// ========================
// RADAR SKILL CHARTS
// ========================
const skillCharts = [
    { id: 'chart1', label: 'Troubleshooting', data: [4, 3.2, 3, 3.9, 4], maxValue: 5 },
    { id: 'chart2', label: 'PC Building', data: [4.9, 4, 3.8, 4.6, 4.9], maxValue: 5 },
    { id: 'chart3', label: 'CCTV Installation', data: [4, 3, 3.4, 3.9, 4], maxValue: 5 },
    { id: 'chart4', label: 'Programming', data: [3.9, 3, 3, 3.5, 3.9], maxValue: 5 },
    { id: 'chart5', label: 'Designing', data: [3.2, 2.9, 2.9, 2.8, 4], maxValue: 5 },
    { id: 'chart6', label: 'Networking', data: [3.5, 3.5, 3.5, 3.5, 4.2], maxValue: 5 }
];

function createAnimatedRadarChart({ ctx, label, data, maxValue, steps = 30 }) {
    const animatedData = data.map(() => 0);
    let currentStep = 0;

    const chart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['IQ', 'Experience', 'Hands-on', 'Consistency', 'Learning Ability'],
            datasets: [{
                label,
                data: animatedData,
                fill: true,
                backgroundColor: 'rgba(76,175,255,0.2)',
                borderColor: 'rgba(76,175,255,1)',
                pointBackgroundColor: 'rgba(76,175,255,1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(76,175,255,1)'
            }]
        },
        options: {
            responsive: true,
            animation: false,
            scales: {
                r: {
                    angleLines: { display: true, color: 'rgba(216,196,255,0.3)' },
                    grid: { color: 'rgba(216,196,255,0.2)' },
                    pointLabels: { color: '#d8c4ff' },
                    ticks: { display: false },
                    suggestedMin: 0,
                    suggestedMax: maxValue
                }
            },
            plugins: { legend: { display: false } }
        },
        plugins: [{
            afterDraw: (chart) => {
                const rScale = chart.scales.r;
                const ctx = chart.ctx;
                ctx.save();
                ctx.fillStyle = '#d8c4ff';
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                for (let i = 1; i <= 5; i++) {
                    const radius = (rScale.drawingArea / 5) * i;
                    ctx.fillText(i, chart.width / 2, chart.height / 2 - radius);
                }
                ctx.restore();
            }
        }]
    });

    function animate() {
        currentStep++;
        data.forEach((val, i) => animatedData[i] = val * (currentStep / steps));
        chart.update();
        if (currentStep < steps) requestAnimationFrame(animate);
    }

    animate();
    return chart;
}

// Initialize all skill charts
skillCharts.forEach(skill => {
    const ctx = document.getElementById(skill.id).getContext('2d');
    createAnimatedRadarChart({ ctx, label: skill.label, data: skill.data, maxValue: skill.maxValue });
});
