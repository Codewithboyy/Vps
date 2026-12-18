import type { ExtensionConfig as SdkExtensionConfig } from '@pterodactyl/sdk';

export type ExtensionId = 'euphoria-ui';
export type ExtensionScreenId = never;
export type ExtensionPermission = never;
export interface ExtensionConfig extends SdkExtensionConfig {}
export type ExtensionPublicConfigKey = never;
export type ExtensionPublicConfig = Pick<ExtensionConfig, ExtensionPublicConfigKey>;
export interface ThemeSettings {
    readonly accent: string;
    readonly logo: string | null;
    readonly backgroundImage: string | null;
    readonly backgroundVideo: string;
    readonly backgroundOpacity: number;
    readonly announcement: string;
    readonly loadingGif: string | null;
}
