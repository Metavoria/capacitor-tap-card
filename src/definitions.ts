export interface TapCardPluginPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
