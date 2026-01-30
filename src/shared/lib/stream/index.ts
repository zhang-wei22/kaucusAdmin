// Stub file for legacy websocket compatibility
export class ContixsSocket {
  constructor(_url?: string, _options?: any) {}
  connect() {}
  disconnect() {}
  on(_event: string, _callback: (...args: any[]) => void) {}
  emit(_event: string, ..._args: any[]) {}
  send(_data: any) {}
  subscribe(_channel: string, _callback?: any) {}
  unsubscribe(_channel: string) {}
}

export default ContixsSocket;
