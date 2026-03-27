<canvas id="chart"></canvas>
new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Food', 'Rent'],
        datasets: [{
            data: [5000, 10000]
        }]
    }
});