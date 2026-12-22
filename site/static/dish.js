// One bead for each finding. Switch to the revision and the resolved beads leave the dish.
// The page is complete without this file; it opens on the first review.
const stage = document.querySelector('.stage');
if (stage) {
	const versions = [...stage.querySelectorAll('.versions button')];
	const beads = [...stage.querySelectorAll('.dish button')];
	for (const button of versions) {
		button.addEventListener('click', () => {
			stage.dataset.version = button.dataset.set;
			for (const other of versions) other.setAttribute('aria-pressed', String(other === button));
			for (const part of stage.querySelectorAll('[data-in]')) part.hidden = part.dataset.in !== button.dataset.set;
		});
	}
	for (const bead of beads) {
		bead.addEventListener('click', () => {
			for (const other of beads) other.setAttribute('aria-pressed', String(other === bead));
			for (const text of stage.querySelectorAll('.finding [data-finding]')) text.hidden = text.dataset.finding !== bead.dataset.finding;
		});
	}
}
