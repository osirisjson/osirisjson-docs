// Opens and closes the dropdowns of the header: the menus and the theme button.
// Each is an element with data-nav-dropdown. Its first button opens it.
const CLOSE_DELAY_MS = 500;
const dropdowns = [...document.querySelectorAll<HTMLElement>('[data-nav-dropdown]')];
const closeTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
/** The menu that the mouse opened. The first click keeps it open instead of closing it. */
let openedByHover: HTMLElement | undefined;

export const setOpen = (dropdown: HTMLElement, isOpen: boolean) => {
	clearTimeout(closeTimers.get(dropdown));
	dropdown.classList.toggle('is-open', isOpen);
	dropdown.querySelector('button')?.setAttribute('aria-expanded', String(isOpen));
	if (!isOpen && openedByHover === dropdown) openedByHover = undefined;
};
const openOnly = (dropdown: HTMLElement) => {
	// The open mobile menu would cover the dropdown.
	document.querySelector<HTMLElement>('.sidebar-pane:popover-open')?.hidePopover();
	dropdowns.forEach((other) => setOpen(other, other === dropdown));
};

dropdowns.forEach((dropdown) => {
	// Only for a mouse. A finger also "enters" the menu just before it selects it.
	dropdown.addEventListener('pointerenter', ({ pointerType }) => {
		if (pointerType !== 'mouse') return;
		if (!dropdown.classList.contains('is-open')) openedByHover = dropdown;
		openOnly(dropdown);
	});
	dropdown.addEventListener('pointerleave', ({ pointerType }) => {
		if (pointerType !== 'mouse') return;
		clearTimeout(closeTimers.get(dropdown));
		closeTimers.set(
			dropdown,
			setTimeout(() => setOpen(dropdown, false), CLOSE_DELAY_MS),
		);
	});
	// The keyboard moved on to another link.
	dropdown.addEventListener('focusout', ({ relatedTarget }) => {
		if (relatedTarget instanceof Node && !dropdown.contains(relatedTarget))
			setOpen(dropdown, false);
	});
	dropdown.querySelector('button')?.addEventListener('click', () => {
		if (dropdown.classList.contains('is-open') && openedByHover !== dropdown) {
			setOpen(dropdown, false);
			return;
		}
		openedByHover = undefined;
		openOnly(dropdown);
	});
});

document.addEventListener('click', ({ target }) => {
	dropdowns.forEach((dropdown) => {
		if (!dropdown.contains(target as Node)) setOpen(dropdown, false);
	});
});

document.addEventListener('keydown', ({ key }) => {
	if (key !== 'Escape') return;
	dropdowns.forEach((dropdown) => {
		if (dropdown.contains(document.activeElement)) dropdown.querySelector('button')?.focus();
		setOpen(dropdown, false);
	});
});
