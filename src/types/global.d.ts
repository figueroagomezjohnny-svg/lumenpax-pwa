declare global {
  interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[];
    readonly userChoice: Promise<{
      outcome: 'accepted' | 'dismissed';
      platform: string;
    }>;
    prompt(): Promise<void>;
  }

  interface Window {
    __lumenpax_deferred_prompt?: BeforeInstallPromptEvent | null;
    PasswordCredential?: {
      new (data: { id: string; password: string; name?: string }): Credential;
    };
  }

  interface Navigator {
    standalone?: boolean;
  }
}

export {};
