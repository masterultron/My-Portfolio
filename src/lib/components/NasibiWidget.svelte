<script lang="ts">
  import { onMount } from 'svelte';
  import { env } from '$env/dynamic/public';

  export interface NasibiAction {
    tool: string;
    args?: Record<string, string>;
  }

  let { onAction }: { onAction?: (action: NasibiAction) => void } = $props();

  const rawUrl = (env.PUBLIC_NASIBI_URL || '').trim().replace(/\/+$/, '');

  function getValidOrigin(url: string): string | null {
    if (!url) return null;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
      return parsed.origin;
    } catch {
      return null;
    }
  }

  onMount(() => {
    const origin = getValidOrigin(rawUrl);
    if (!origin) return;

    let script: HTMLScriptElement | null = null;

    const mountWidget = () => {
      if (script || !navigator.onLine) return;
      script = document.createElement('script');
      script.src = `${rawUrl}/embed.js`;
      script.dataset.tenant = 'portfolio';
      script.defer = true;
      document.body.appendChild(script);
    };

    const unmountWidget = () => {
      script?.remove();
      script = null;
      document
        .querySelectorAll('iframe[title="Nasībī chat"]')
        .forEach((frame) => frame.remove());
    };

    const handleActionEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ tenant?: string; actions?: NasibiAction[] }>).detail;
      if (!detail || detail.tenant !== 'portfolio' || !Array.isArray(detail.actions)) return;
      for (const action of detail.actions) {
        if (action && typeof action.tool === 'string') {
          onAction?.(action);
        }
      }
    };

    mountWidget();
    window.addEventListener('online', mountWidget);
    window.addEventListener('offline', unmountWidget);
    window.addEventListener('nasibi:action', handleActionEvent);

    return () => {
      window.removeEventListener('online', mountWidget);
      window.removeEventListener('offline', unmountWidget);
      window.removeEventListener('nasibi:action', handleActionEvent);
      unmountWidget();
    };
  });
</script>
