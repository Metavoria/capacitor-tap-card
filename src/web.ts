import { WebPlugin } from '@capacitor/core';

import type { TapCardPluginPlugin } from './definitions';

export class TapCardPluginWeb extends WebPlugin implements TapCardPluginPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
