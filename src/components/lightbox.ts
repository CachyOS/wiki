interface LightboxItem {
  src: string;
  alt: string;
}

const DIALOG_ID = 'cachy-image-lightbox';

function getOrCreateDialog(): HTMLDialogElement {
  const existing = document.getElementById(DIALOG_ID);
  if (existing instanceof HTMLDialogElement) {
    return existing;
  }

  const dialog = document.createElement('dialog');
  dialog.id = DIALOG_ID;
  dialog.className = 'cachy-lightbox';
  dialog.setAttribute('aria-label', 'Image preview');
  dialog.innerHTML = `
    <div class="cachy-lightbox__toolbar">
      <span class="cachy-lightbox__counter" data-lb-counter></span>
      <button type="button" class="cachy-lightbox__btn cachy-lightbox__close" data-lb-close aria-label="Close image preview">×</button>
    </div>
    <div class="cachy-lightbox__stage">
      <button type="button" class="cachy-lightbox__btn cachy-lightbox__nav cachy-lightbox__prev" data-lb-prev aria-label="Previous image">‹</button>
      <img class="cachy-lightbox__img" data-lb-img alt="" />
      <button type="button" class="cachy-lightbox__btn cachy-lightbox__nav cachy-lightbox__next" data-lb-next aria-label="Next image">›</button>
    </div>
    <p class="cachy-lightbox__caption" data-lb-caption></p>
  `;
  document.body.appendChild(dialog);
  return dialog;
}

export function initLightbox(): void {
  const win = window as unknown as { __cachyLightboxInit?: boolean };
  if (win.__cachyLightboxInit) return;
  win.__cachyLightboxInit = true;

  let items: LightboxItem[] = [];
  let currentIndex = 0;

  const render = (dialog: HTMLDialogElement) => {
    const item = items[currentIndex];
    if (!item) return;

    const img = dialog.querySelector<HTMLImageElement>('[data-lb-img]');
    const caption = dialog.querySelector<HTMLElement>('[data-lb-caption]');
    const counter = dialog.querySelector<HTMLElement>('[data-lb-counter]');
    const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-prev]');
    const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-next]');

    if (img) {
      img.src = item.src;
      img.alt = item.alt;
    }
    if (caption) {
      caption.textContent = item.alt;
      caption.hidden = !item.alt;
    }
    const isGallery = items.length > 1;
    if (counter) {
      counter.textContent = isGallery ? `${currentIndex + 1} / ${items.length}` : '';
      counter.hidden = !isGallery;
    }
    if (prevBtn) prevBtn.hidden = !isGallery;
    if (nextBtn) nextBtn.hidden = !isGallery;
  };

  const step = (dialog: HTMLDialogElement, delta: number) => {
    if (items.length <= 1) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    render(dialog);
  };

  const openLightbox = (trigger: HTMLElement) => {
    const groupName = trigger.dataset.lightboxGroup;
    if (groupName) {
      const groupNodes = Array.from(
        document.querySelectorAll<HTMLElement>(`[data-lightbox-group="${CSS.escape(groupName)}"]`)
      );
      items = groupNodes.map((node) => ({
        src: node.dataset.lightboxSrc ?? '',
        alt: node.dataset.lightboxAlt ?? '',
      }));
      currentIndex = Math.max(0, groupNodes.indexOf(trigger));
    } else {
      items = [
        {
          src: trigger.dataset.lightboxSrc ?? '',
          alt: trigger.dataset.lightboxAlt ?? '',
        },
      ];
      currentIndex = 0;
    }

    const dialog = getOrCreateDialog();
    render(dialog);
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest<HTMLElement>('[data-lightbox-src]');
    if (trigger) {
      event.preventDefault();
      openLightbox(trigger);
      return;
    }

    const dialog = document.getElementById(DIALOG_ID);
    if (!(dialog instanceof HTMLDialogElement) || !dialog.open) return;

    if (target.closest('[data-lb-close]') || target === dialog) {
      dialog.close();
      return;
    }
    if (target.closest('[data-lb-prev]')) {
      step(dialog, -1);
      return;
    }
    if (target.closest('[data-lb-next]')) {
      step(dialog, 1);
      return;
    }
    if (target.classList.contains('cachy-lightbox__stage')) {
      dialog.close();
    }
  });

  document.addEventListener('keydown', (event) => {
    const dialog = document.getElementById(DIALOG_ID);
    if (!(dialog instanceof HTMLDialogElement) || !dialog.open) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(dialog, -1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(dialog, 1);
    }
  });
}
