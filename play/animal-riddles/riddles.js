(() => {
  const cards = Array.from(document.querySelectorAll('.riddle[data-answer]'));
  const progress = document.getElementById('progress-bar');
  const count = document.getElementById('progress-text');
  const finished = document.getElementById('finished');
  const reset = document.getElementById('reset');
  if (!cards.length || !progress || !count || !finished || !reset) return;
  const solved = new Set();
  const audios = Array.from(document.querySelectorAll('.riddle audio'));
  const update = () => {
    progress.value = solved.size;
    progress.textContent = count.textContent = `${solved.size} of ${cards.length} guessed`;
    finished.hidden = solved.size !== cards.length;
  };
  audios.forEach(audio => audio.addEventListener('play', () => {
    audios.forEach(other => { if (other !== audio) other.pause(); });
  }));
  cards.forEach(card => {
    const choices = Array.from(card.querySelectorAll('.choice'));
    const feedback = card.querySelector('.feedback');
    const answer = card.querySelector('details');
    choices.forEach(choice => choice.addEventListener('click', () => {
      if (solved.has(card.id)) return;
      choices.forEach(other => other.classList.remove('incorrect'));
      feedback.classList.remove('retry');
      if (choice.dataset.animal === card.dataset.answer) {
        solved.add(card.id);
        choice.classList.add('correct');
        feedback.classList.add('success');
        feedback.textContent = `That's right! It's ${choice.textContent.trim().toLowerCase()}!`;
        choices.forEach(other => { other.disabled = true; });
        card.querySelector('audio').pause();
        answer.open = true;
        answer.querySelector('summary').focus({preventScroll:true});
        update();
      } else {
        choice.classList.add('incorrect');
        feedback.classList.add('retry');
        feedback.textContent = 'Not quite! Listen or read the clue again, then have another try.';
      }
    }));
  });
  reset.addEventListener('click', () => {
    solved.clear();
    audios.forEach(audio => { audio.pause(); if (audio.readyState > 0) audio.currentTime = 0; });
    cards.forEach(card => {
      card.querySelectorAll('.choice').forEach(choice => {
        choice.disabled = false; choice.classList.remove('correct','incorrect');
      });
      const feedback = card.querySelector('.feedback');
      feedback.classList.remove('success','retry');
      feedback.textContent = 'Pick one of the three animals.';
      card.querySelector('details').open = false;
    });
    update();
  });
  update();
  document.documentElement.classList.add('js');
})();
