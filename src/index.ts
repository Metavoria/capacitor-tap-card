import { registerPlugin } from '@capacitor/core';

import type { TapCardPluginPlugin } from './definitions';

const TapCardPlugin = registerPlugin<TapCardPluginPlugin>('TapCardPlugin', {
  web: () => import('./web').then((m) => new m.TapCardPluginWeb()),
});

export * from './definitions';
export { TapCardPlugin };
