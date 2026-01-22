import { RouterCredentials, SignalData, RouterResponse } from '../types/router';

const TIMEOUT = 10000;

export class RouterApiService {
  private baseUrl: string;
  private credentials: RouterCredentials;
  private token: string = '';

  constructor(credentials: RouterCredentials) {
    this.credentials = credentials;
    this.baseUrl = `http://${credentials.ip}`;
  }

  private async makeRequest(
    url: string,
    method: 'GET' | 'POST' = 'GET',
    body?: any
  ): Promise<any> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'Mozilla/5.0',
          'X-Requested-With': 'XMLHttpRequest',
        },
        signal: controller.signal,
      };

      if (body) {
        options.body = new URLSearchParams(body).toString();
      }

      const response = await fetch(url, options);
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Connection timeout');
      }
      throw error;
    }
  }

  async login(): Promise<boolean> {
    try {
      const userB64 = btoa(this.credentials.username);
      const passB64 = btoa(this.credentials.password);

      const loginData = {
        isTest: 'false',
        goformId: 'LOGIN',
        username: userB64,
        password: passB64,
        CSRFToken: '',
      };

      const response: RouterResponse = await this.makeRequest(
        `${this.baseUrl}/goform/goform_set_cmd_process`,
        'POST',
        loginData
      );

      if (response.result === '0' || response.result === '4') {
        await this.fetchToken();
        return true;
      }
      return false;
    } catch (error) {
      throw new Error('Login failed. Check IP and credentials.');
    }
  }

  private async fetchToken(): Promise<void> {
    try {
      const timestamp = Date.now();
      const url = `${this.baseUrl}/goform/goform_get_cmd_process?cmd=get_token&isTest=false&_=${timestamp}`;
      const response = await this.makeRequest(url);
      this.token = response.token || '';
    } catch (error) {
      console.warn('Token fetch failed, continuing without token');
    }
  }

  async getSignalData(): Promise<SignalData> {
    try {
      const timestamp = Date.now();
      
      // Fetch basic info (PCI, FREQ, BAND)
      const url1 = `${this.baseUrl}/goform/goform_get_cmd_process?cmd=nv_pci,nv_arfcn,lte_band,cell_id&multi_data=1&isTest=false&_=${timestamp}`;
      const data1 = await this.makeRequest(url1);

      // Fetch signal data (same as PowerShell script)
      const url2 = `${this.baseUrl}/goform/goform_get_cmd_process?cmd=sinr,rsrp,lte_rsrp,rssi,rscp,ecio&multi_data=1&isTest=false&_=${timestamp + 1}`;
      const data2 = await this.makeRequest(url2);

      // Fetch system_status as fallback (like PowerShell)
      const url3 = `${this.baseUrl}/goform/goform_get_cmd_process?cmd=system_status&isTest=false&_=${timestamp + 2}`;
      const data3 = await this.makeRequest(url3);

      // Parse SINR (match PowerShell logic exactly)
      let sinr = '0';
      if (data2.sinr && data2.sinr !== '') {
        sinr = data2.sinr;
      } else if (data3.sinr && data3.sinr !== '') {
        sinr = data3.sinr;
      }
      sinr = String(sinr).replace('dB', '').trim();

      // Parse RSRP with fallbacks
      let rsrp = '0';
      if (data2.rsrp && data2.rsrp !== '') {
        rsrp = data2.rsrp;
      } else if (data2.lte_rsrp && data2.lte_rsrp !== '') {
        rsrp = data2.lte_rsrp;
      } else if (data3.rsrp && data3.rsrp !== '') {
        rsrp = data3.rsrp;
      }
      rsrp = String(rsrp).replace('dBm', '').trim();

      // Debug logging
      console.log('Signal Debug:', {
        'data2.sinr': data2.sinr,
        'data3.sinr': data3.sinr,
        'parsed_sinr': sinr,
        'parsed_rsrp': rsrp
      });

      return {
        pci: data1.nv_pci || '---',
        earfcn: data1.nv_arfcn || '---',
        band: data1.lte_band || '---',
        cellId: data1.cell_id || '---',
        sinr,
        rsrp,
      };
    } catch (error) {
      throw new Error('Failed to fetch signal data');
    }
  }

  async lockBand(bandId: string): Promise<boolean> {
    const bandMap: { [key: string]: { array: string; state: string } } = {
      '3': { array: '4,0,0,0,0,0,0,0', state: 'yes' },
      '28': { array: '0,0,0,8,0,0,0,0', state: 'yes' },
      '40': { array: '0,0,0,0,128,0,0,0', state: 'yes' },
      '41': { array: '0,0,0,0,0,1,0,0', state: 'yes' },
      '0': { array: '4,0,0,0,0,0,0,0', state: 'no' },
    };

    const config = bandMap[bandId];
    if (!config) return false;

    try {
      const payload = {
        isTest: 'false',
        goformId: 'TZ_SET_LOCK_BAND',
        band_state: config.state,
        band_list: config.array,
        wcdma_list: '0,0,0',
        tds_list: '0,0',
        zeact: '1',
        CSRFToken: this.token,
      };

      const response: RouterResponse = await this.makeRequest(
        `${this.baseUrl}/goform/goform_set_cmd_process`,
        'POST',
        payload
      );

      return response.result === 'success' || response.result === '0';
    } catch (error) {
      throw new Error('Band lock failed');
    }
  }

  async lockFrequency(pci: string, earfcn: string): Promise<boolean> {
    try {
      const payload = {
        isTest: 'false',
        goformId: 'LOCK_FREQUENCY',
        actionlte: '1',
        uarfcnlte: earfcn,
        cellParaIdlte: pci,
        CSRFToken: this.token,
      };

      const response: RouterResponse = await this.makeRequest(
        `${this.baseUrl}/goform/goform_set_cmd_process`,
        'POST',
        payload
      );

      if (response.result === 'success' || response.result === '0') {
        await this.reboot();
        return true;
      }
      return false;
    } catch (error) {
      throw new Error('Frequency lock failed');
    }
  }

  async unlockFrequency(): Promise<boolean> {
    try {
      const payload = {
        isTest: 'false',
        goformId: 'LOCK_FREQUENCY',
        actionlte: '0',
        uarfcnlte: '',
        cellParaIdlte: '',
        CSRFToken: this.token,
      };

      const response: RouterResponse = await this.makeRequest(
        `${this.baseUrl}/goform/goform_set_cmd_process`,
        'POST',
        payload
      );

      if (response.result === 'success' || response.result === '0') {
        await this.reboot();
        return true;
      }
      return false;
    } catch (error) {
      throw new Error('Unlock failed');
    }
  }

  private async reboot(): Promise<void> {
    try {
      const payload = {
        isTest: 'false',
        goformId: 'REBOOT_DEVICE',
        CSRFToken: this.token,
      };

      await this.makeRequest(
        `${this.baseUrl}/goform/goform_set_cmd_process`,
        'POST',
        payload
      );
    } catch (error) {
      console.log('Reboot signal sent');
    }
  }
}
