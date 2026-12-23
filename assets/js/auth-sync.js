window.AuthSync = {
  recordScore(entry) {
    const logs = JSON.parse(localStorage.getItem('mathPlatformScoresAr') || '[]');
    logs.push({ ...entry, timestamp: new Date().toISOString() });
    localStorage.setItem('mathPlatformScoresAr', JSON.stringify(logs));
  }
};
