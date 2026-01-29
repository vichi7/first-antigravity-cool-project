window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sun = document.querySelector('.sun');
    const moon = document.querySelector('.moon');

    // Orbital radius (distance from Earth center)
    const orbitRadius = 380; // Fits within viewport around the 600px globe

    // Calculate scroll progress (0 to 1)
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = scrollHeight > 0 ? scrollY / scrollHeight : 0;

    // Degrees to radians helper
    const degToRad = (deg) => deg * (Math.PI / 180);

    // Sun: starts at 270° (bottom), moves to 0° (right) as you scroll
    // That's a 90° movement from 270° to 360° (same as 0°)
    const sunStartDeg = 270;
    const sunEndDeg = 360; // 0° = 360°
    const sunAngleDeg = sunStartDeg + (sunEndDeg - sunStartDeg) * scrollProgress;
    const sunAngle = degToRad(sunAngleDeg);

    // Moon: starts at 90° (top), moves to 180° (left) as you scroll
    const moonStartDeg = 90;
    const moonEndDeg = 180;
    const moonAngleDeg = moonStartDeg + (moonEndDeg - moonStartDeg) * scrollProgress;
    const moonAngle = degToRad(moonAngleDeg);

    // Calculate X and Y positions (2D orbit in the XY plane around Earth center)
    // cos(angle) = X, sin(angle) = Y (standard unit circle)
    if (sun) {
        const sunX = Math.cos(sunAngle) * orbitRadius;
        const sunY = -Math.sin(sunAngle) * orbitRadius; // Negative because CSS Y is inverted
        sun.style.transform = `translate(${sunX}px, ${sunY}px)`;
    }

    if (moon) {
        const moonX = Math.cos(moonAngle) * orbitRadius;
        const moonY = -Math.sin(moonAngle) * orbitRadius;
        moon.style.transform = `translate(${moonX}px, ${moonY}px)`;
    }
});

// Initialize positions on load
window.addEventListener('load', () => {
    window.dispatchEvent(new Event('scroll'));
});
