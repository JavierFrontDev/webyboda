const container = document.querySelector('.img-photo');
const img = container.querySelector('img');

container.addEventListener('mousemove', (e) => {
  const rect = container.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  img.style.transformOrigin = `${x}% ${y}%`;
  img.style.transform = 'scale(1.1)';
});

container.addEventListener('mouseleave', () => {
  img.style.transformOrigin = 'center center';
  img.style.transform = 'scale(1)';
});