// 图表数据
const chartData = {
    line: {
        labels: ['4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月', '1月', '2月', '3月', '4月', '5月', '6月'],
        datasets: [
            {
                label: '最高温度',
                data: [32, 33, 34, 34, 33, 31, 30, 29, 30, 29, 26, 23, 21, 25, 31],
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.1)',
                tension: 0.1
            },
            {
                label: '最低温度',
                data: [19, 19, 20, 22, 22, 21, 22, 16, 18, 18, 17, 14, 15, 16, 16],
                borderColor: 'rgb(54, 162, 235)',
                backgroundColor: 'rgba(54, 162, 235, 0.1)',
                tension: 0.1
            }
        ]
    },
    bar: {
        labels: ["FY2013", "FY2014", "FY2015", "FY2016", "FY2017", "FY2018", "FY2019"],
        datasets: [{
            label: '淘宝/天猫GMV (亿元)',
            data: [10770, 16780, 24440, 30920, 37670, 48200, 57270],
            backgroundColor: [
                'rgba(255, 99, 132, 0.7)',
                'rgba(54, 162, 235, 0.7)',
                'rgba(255, 206, 86, 0.7)',
                'rgba(75, 192, 192, 0.7)',
                'rgba(153, 102, 255, 0.7)',
                'rgba(255, 159, 64, 0.7)',
                'rgba(199, 199, 199, 0.7)'
            ],
            borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)',
                'rgba(199, 199, 199, 1)'
            ],
            borderWidth: 1
        }]
    },
    horizontalBar: {
        labels: ["家政、家教、保姆等生活服务", "飞机票、火车票", "家具", "手机、手机配件", 
                "计算机及其配套产品", "汽车用品", "通信充值、游戏充值", "个人护理用品", 
                "书报杂志及音像制品", "餐饮、旅游、住宿", "家用电器", 
                "食品、饮料、烟酒、保健品", "家庭日杂用品", "保险、演出票务", 
                "服装、鞋帽、家用纺织品", "数码产品", "其他商品和服务", "工艺品、收藏品"],
        datasets: [{
            label: '线上替代率',
            data: [0.959, 0.951, 0.935, 0.924, 0.893, 
                  0.892, 0.865, 0.863, 0.860, 0.856, 
                  0.854, 0.835, 0.826, 0.816, 0.798, 
                  0.765, 0.763, 0.67],
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
        }]
    },
    stackedArea: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        datasets: [
            {
                label: '物流成本A',
                data: [198, 215, 245, 222, 200, 236, 201, 253, 236, 200, 266, 290],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: '物流成本B',
                data: [203, 236, 200, 236, 269, 216, 298, 333, 301, 349, 360, 368],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: '物流成本C',
                data: [185, 205, 226, 199, 238, 200, 250, 209, 246, 219, 253, 288],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }
        ]
    },
    histogram: {
        datasets: [{
            label: '正态分布数据',
            data: Array.from({length: 10000}, () => {
                // 生成正态分布随机数
                let u = 0, v = 0;
                while(u === 0) u = Math.random();
                while(v === 0) v = Math.random();
                return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
            }),
            backgroundColor: 'rgba(75, 192, 192, 0.7)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    },
    pie: {
        labels: ['购物', '人情往来', '餐饮美食', '通信物流', '生活日用', '交通出行', '休闲娱乐', '其他'],
        datasets: [{
            data: [800, 100, 1000, 200, 300, 200, 200, 200],
            backgroundColor: [
                'rgba(255, 99, 132, 0.7)',
                'rgba(54, 162, 235, 0.7)',
                'rgba(255, 206, 86, 0.7)',
                'rgba(75, 192, 192, 0.7)',
                'rgba(153, 102, 255, 0.7)',
                'rgba(255, 159, 64, 0.7)',
                'rgba(199, 199, 199, 0.7)',
                'rgba(83, 102, 255, 0.7)'
            ],
            borderWidth: 1
        }]
    },
    scatter: {
        datasets: [{
            label: '刹车距离',
            data: [
                {x: 10, y: 0.5}, {x: 20, y: 2.0}, {x: 30, y: 4.4}, 
                {x: 40, y: 7.9}, {x: 50, y: 12.3}, {x: 60, y: 17.7},
                {x: 70, y: 24.1}, {x: 80, y: 31.5}, {x: 90, y: 39.9},
                {x: 100, y: 49.2}, {x: 110, y: 59.5}, {x: 120, y: 70.8},
                {x: 130, y: 83.1}, {x: 140, y: 96.4}, {x: 150, y: 110.7},
                {x: 160, y: 126.0}, {x: 170, y: 142.2}, {x: 180, y: 159.4},
                {x: 190, y: 177.6}, {x: 200, y: 196.8}
            ],
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
            pointRadius: 6,
            pointHoverRadius: 8
        }]
    },
    box: {
        labels: ['2018年', '2017年'],
        datasets: [
            {
                label: '发电量(万千瓦时)',
                data: [5200, 5254.5, 5283.4, 5107.8, 5443.3, 5550.6, 
                      6400.2, 6404.9, 5483.1, 5330.2, 5543, 6199.9],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: '发电量(万千瓦时)',
                data: [4605.2, 4710.3, 5168.9, 4767.2, 4947, 5203, 
                      6047.4, 5945.5, 5219.6, 5038.1, 5196.3, 5698.6],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }
        ]
    },
    radar: {
        labels: ['研究型(I)', '艺术型(A)', '社会型(S)', '企业型(E)', '传统型(C)', '现实型(R)'],
        datasets: [
            {
                label: '兴趣维度1',
                data: [0.40, 0.32, 0.35, 0.30, 0.30, 0.88],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2
            },
            {
                label: '兴趣维度2',
                data: [0.85, 0.35, 0.30, 0.40, 0.40, 0.30],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2
            },
            {
                label: '兴趣维度3',
                data: [0.43, 0.89, 0.30, 0.28, 0.22, 0.30],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 2
            },
            {
                label: '兴趣维度4',
                data: [0.30, 0.25, 0.48, 0.85, 0.45, 0.40],
                backgroundColor: 'rgba(255, 206, 86, 0.2)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 2
            },
            {
                label: '兴趣维度5',
                data: [0.20, 0.38, 0.87, 0.45, 0.32, 0.28],
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 2
            },
            {
                label: '兴趣维度6',
                data: [0.34, 0.31, 0.38, 0.40, 0.92, 0.28],
                backgroundColor: 'rgba(255, 159, 64, 0.2)',
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 2
            }
        ]
    },
    errorBar: {
        labels: ['春季', '夏季', '秋季'],
        datasets: [
            {
                label: '样本1',
                data: [2.04, 1.57, 1.63],
                backgroundColor: 'rgba(255, 99, 132, 0.7)',
                errorBars: {
                    '春季': {plus: 0.16, minus: 0.16},
                    '夏季': {plus: 0.08, minus: 0.08},
                    '秋季': {plus: 0.10, minus: 0.10}
                }
            },
            {
                label: '样本2',
                data: [1.69, 1.61, 1.64],
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                errorBars: {
                    '春季': {plus: 0.27, minus: 0.27},
                    '夏季': {plus: 0.14, minus: 0.14},
                    '秋季': {plus: 0.14, minus: 0.14}
                }
            },
            {
                label: '样本3',
                data: [4.65, 4.99, 4.94],
                backgroundColor: 'rgba(255, 206, 86, 0.7)',
                errorBars: {
                    '春季': {plus: 0.34, minus: 0.34},
                    '夏季': {plus: 0.32, minus: 0.32},
                    '秋季': {plus: 0.29, minus: 0.29}
                }
            },
            {
                label: '样本4',
                data: [3.39, 2.33, 4.10],
                backgroundColor: 'rgba(75, 192, 192, 0.7)',
                errorBars: {
                    '春季': {plus: 0.23, minus: 0.23},
                    '夏季': {plus: 0.23, minus: 0.23},
                    '秋季': {plus: 0.39, minus: 0.39}
                }
            }
        ]
    }
};

let currentChart = null;

// 初始化图表容器
function initChartContainer(chartType) {
    const container = document.querySelector('.chart-container');
    if (!container) {
        console.error('Container element not found');
        return;
    }
    
    // 清除容器内容
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    
    if (chartType === 'box') {
        // 创建Plotly容器
        const plotlyDiv = document.createElement('div');
        plotlyDiv.id = 'plotly-box-container';
        plotlyDiv.style.width = '100%';
        plotlyDiv.style.height = '500px';
        container.appendChild(plotlyDiv);
        
        console.log('Created Plotly container');
    } else {
        // 创建Canvas容器
        const canvas = document.createElement('canvas');
        canvas.id = 'chart';
        canvas.style.width = '100%';
        canvas.style.height = '500px';
        container.appendChild(canvas);
        
        console.log('Created Canvas container');
    }
}

// 初始化图表
function initChart(chartType) {
    console.log('Initializing chart:', chartType);
    
    // 先销毁现有图表
    if (currentChart) {
        try {
            if (currentChart.type === 'plotly') {
                Plotly.purge('plotly-box-container');
            } else if (currentChart.destroy) {
                currentChart.destroy();
            }
        } catch (e) {
            console.error('Error destroying chart:', e);
        }
        currentChart = null;
    }
    
    // 初始化新容器
    initChartContainer(chartType);
    
    // 确保容器存在
    const container = document.querySelector('.chart-container');
    if (!container) {
        console.error('Chart container not found');
        return;
    }
    
    switch(chartType) {
        case 'line':
            initLineChart();
            break;
        case 'bar':
            initBarChart();
            break;
        case 'horizontalBar':
            initHorizontalBarChart();
            break;
        case 'stackedArea':
            initStackedAreaChart();
            break;
        case 'histogram':
            initHistogramChart();
            break;
        case 'pie':
            initPieChart();
            break;
        case 'scatter':
            initScatterChart();
            break;
        case 'box':
            initBoxPlot();
            break;
        case 'radar':
            initRadarChart();
            break;
        case 'errorBar':
            initErrorBarChart();
            break;
    }
    
    updateDataTable(chartType);
}

// 各个图表的初始化函数
function initLineChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'line',
        data: chartData.line,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '温度变化折线图'
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: '温度 (°C)'
                    }
                }
            }
        }
    });
}

function initBarChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'bar',
        data: chartData.bar,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '淘宝/天猫GMV年度数据'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'GMV (亿元)'
                    }
                }
            }
        }
    });
}

function initHorizontalBarChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'bar',
        data: chartData.horizontalBar,
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '各类商品/服务线上替代率'
                }
            },
            scales: {
                x: {
                    min: 0.6,
                    max: 1.0,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function initStackedAreaChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'line',
        data: chartData.stackedArea,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '物流成本月度统计'
                }
            },
            scales: {
                x: {
                    stacked: true,
                    title: {
                        display: true,
                        text: '月份'
                    }
                },
                y: {
                    stacked: true,
                    title: {
                        display: true,
                        text: '成本(万元)'
                    }
                }
            },
            elements: {
                line: {
                    fill: 'origin',
                    tension: 0.3
                }
            }
        }
    });
}

function initHistogramChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    
    // 生成直方图数据
    const rawData = Array.from({length: 10000}, () => {
        let u = 0, v = 0;
        while(u === 0) u = Math.random();
        while(v === 0) v = Math.random();
        return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    });
    
    const min = -4;
    const max = 4;
    const binCount = 20;
    const binSize = (max - min) / binCount;
    
    const histogramData = new Array(binCount).fill(0);
    const labels = [];
    
    for (let i = 0; i < binCount; i++) {
        const binStart = min + i * binSize;
        const binEnd = binStart + binSize;
        labels.push(`${binStart.toFixed(1)}-${binEnd.toFixed(1)}`);
    }
    
    rawData.forEach(value => {
        if (value >= min && value <= max) {
            const binIndex = Math.floor((value - min) / binSize);
            if (binIndex >= 0 && binIndex < binCount) {
                histogramData[binIndex]++;
            }
        }
    });
    
    currentChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '正态分布数据',
                data: histogramData,
                backgroundColor: 'rgba(75, 192, 192, 0.7)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '正态分布数据直方图'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '数值区间'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '频数'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

function initPieChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'pie',
        data: chartData.pie,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '支付宝月度账单'
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

function initScatterChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'scatter',
        data: chartData.scatter,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '车速与刹车距离关系'
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    title: {
                        display: true,
                        text: '车速 (km/h)'
                    },
                    min: 0,
                    max: 220
                },
                y: {
                    title: {
                        display: true,
                        text: '刹车距离 (m)'
                    },
                    min: 0,
                    max: 220
                }
            }
        }
    });
}

function initBoxPlot() {
    try {
        const plotlyContainer = document.getElementById('plotly-box-container');
        
        // 准备数据
        const plotlyData = chartData.box.datasets.map(dataset => ({
            y: dataset.data,
            type: 'box',
            name: dataset.label,
            boxpoints: 'all',
            jitter: 0.3,
            pointpos: -1.8,
            marker: {
                size: 4,
                opacity: 0.7,
                color: dataset.backgroundColor
            },
            line: {
                width: 1,
                color: dataset.borderColor || '#333'
            }
        }));
        
        // 设置布局
        const layout = {
            title: '年度发电量比较',
            yaxis: {
                title: '发电量(万千瓦时)',
                range: [4000, 7000],
                gridcolor: '#eee'
            },
            xaxis: {
                gridcolor: '#eee'
            },
            boxmode: 'group',
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)',
            margin: {
                t: 60,
                b: 60,
                l: 60,
                r: 40
            },
            showlegend: true
        };
        
        // 绘制图表
        Plotly.newPlot('plotly-box-container', plotlyData, layout, {
            responsive: true,
            displayModeBar: true
        });
        
        // 标记当前图表类型
        currentChart = { 
            type: 'plotly',
            destroy: function() {
                Plotly.purge('plotly-box-container');
            }
        };
        
    } catch (error) {
        console.error('Failed to initialize Plotly box plot:', error);
        alert('箱形图初始化失败: ' + error.message);
    }
}

function initRadarChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    currentChart = new Chart(ctx, {
        type: 'radar',
        data: chartData.radar,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '霍兰德职业兴趣测试'
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 1,
                    ticks: {
                        stepSize: 0.1,
                        callback: function(value) {
                            return value.toFixed(1);
                        }
                    }
                }
            },
            elements: {
                line: {
                    borderWidth: 2,
                    tension: 0.1
                }
            }
        }
    });
}

function initErrorBarChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    
    // 为误差棒图添加插件支持
    Chart.register({
        id: 'errorBars',
        afterDatasetsDraw: function(chart) {
            const ctx = chart.ctx;
            
            chart.data.datasets.forEach((dataset, datasetIndex) => {
                const meta = chart.getDatasetMeta(datasetIndex);
                const errorBars = chartData.errorBar.datasets[datasetIndex].errorBars;
                
                if (errorBars) {
                    meta.data.forEach((bar, index) => {
                        const errorBar = errorBars[chart.data.labels[index]];
                        if (errorBar) {
                            const x = bar.x;
                            const y = bar.y;
                            const halfWidth = bar.width / 2;
                            
                            // 绘制误差棒
                            ctx.save();
                            ctx.beginPath();
                            // 顶部横线
                            ctx.moveTo(x - halfWidth, y - errorBar.minus);
                            ctx.lineTo(x + halfWidth, y - errorBar.minus);
                            // 垂直线
                            ctx.moveTo(x, y - errorBar.minus);
                            ctx.lineTo(x, y + errorBar.plus);
                            // 底部横线
                            ctx.moveTo(x - halfWidth, y + errorBar.plus);
                            ctx.lineTo(x + halfWidth, y + errorBar.plus);
                            
                            ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
                            ctx.lineWidth = 2;
                            ctx.stroke();
                            ctx.restore();
                        }
                    });
                }
            });
        }
    });

    currentChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartData.errorBar.labels,
            datasets: chartData.errorBar.datasets.map(dataset => ({
                label: dataset.label,
                data: dataset.data,
                backgroundColor: dataset.backgroundColor,
                borderColor: 'rgba(0, 0, 0, 0.8)',
                borderWidth: 1
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '细根生物量季节变化'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '生物量 (g)'
                    }
                }
            },
            barPercentage: 0.8,
            categoryPercentage: 0.9
        },
        plugins: [{
            id: 'errorBars'
        }]
    });
}

// 更新数据表格
function updateDataTable(chartType) {
    const table = document.getElementById('dataTable');
    const data = chartData[chartType];
    
    // 清空表格
    table.innerHTML = '';
    
    // 显示数据表格
    table.style.display = 'table';
    
    if (!data || !data.datasets) {
        table.innerHTML = '<tr><td colspan="3">该图表类型暂无数据编辑器</td></tr>';
        return;
    }
    
    if (chartType === 'box') {
        // 箱形图特殊数据编辑器
        createBoxPlotDataTable(table, data);
    } else if (chartType === 'scatter') {
        // 散点图特殊处理
        createScatterDataTable(table, data);
    } else {
        // 标准图表数据编辑器
        createStandardDataTable(table, data);
    }
}

// 创建箱形图数据表格
function createBoxPlotDataTable(table, data) {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    headerRow.innerHTML = `
        <th>数据集</th>
        <th>数据点</th>
        <th>数值</th>
        <th>操作</th>
    `;
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    
    data.datasets.forEach((dataset, datasetIndex) => {
        dataset.data.forEach((value, valueIndex) => {
            const row = document.createElement('tr');
            
            const datasetCell = document.createElement('td');
            datasetCell.textContent = dataset.label;
            row.appendChild(datasetCell);
            
            const indexCell = document.createElement('td');
            indexCell.textContent = `点 ${valueIndex + 1}`;
            row.appendChild(indexCell);
            
            const valueCell = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'number';
            input.value = value;
            input.step = "0.1";
            input.style.width = '100px';
            input.addEventListener('change', (e) => {
                dataset.data[valueIndex] = Number(e.target.value);
                // 重新绘制箱形图
                initChart('box');
            });
            valueCell.appendChild(input);
            row.appendChild(valueCell);
            
            const actionCell = document.createElement('td');
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '删除';
            deleteBtn.className = 'delete-btn';
            deleteBtn.addEventListener('click', () => {
                dataset.data.splice(valueIndex, 1);
                initChart('box');
            });
            actionCell.appendChild(deleteBtn);
            row.appendChild(actionCell);
            
            tbody.appendChild(row);
        });
        
        // 添加新数据行
        const addRow = document.createElement('tr');
        addRow.innerHTML = `
            <td>${dataset.label}</td>
            <td>新数据点</td>
            <td>
                <input type="number" id="new-value-${datasetIndex}" placeholder="输入新值" step="0.1" style="width: 100px;">
            </td>
            <td>
                <button class="add-btn" data-dataset="${datasetIndex}">添加</button>
            </td>
        `;
        tbody.appendChild(addRow);
    });
    
    table.appendChild(tbody);
    
    // 添加事件监听器
    table.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const datasetIndex = parseInt(e.target.getAttribute('data-dataset'));
            const input = document.getElementById(`new-value-${datasetIndex}`);
            const newValue = parseFloat(input.value);
            
            if (!isNaN(newValue)) {
                chartData.box.datasets[datasetIndex].data.push(newValue);
                input.value = '';
                initChart('box');
            }
        });
    });
}

// 创建散点图数据表格
function createScatterDataTable(table, data) {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    headerRow.innerHTML = `
        <th>数据点</th>
        <th>车速 (km/h)</th>
        <th>刹车距离 (m)</th>
    `;
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    
    data.datasets[0].data.forEach((point, index) => {
        const row = document.createElement('tr');
        
        const pointCell = document.createElement('td');
        pointCell.textContent = `点 ${index + 1}`;
        row.appendChild(pointCell);
        
        const xValueCell = document.createElement('td');
        const xInput = document.createElement('input');
        xInput.type = 'number';
        xInput.value = point.x;
        xInput.step = "0.1";
        xInput.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            if (!isNaN(value)) {
                point.x = value;
                currentChart.update();
            }
        });
        xValueCell.appendChild(xInput);
        row.appendChild(xValueCell);
        
        const yValueCell = document.createElement('td');
        const yInput = document.createElement('input');
        yInput.type = 'number';
        yInput.value = point.y;
        yInput.step = "0.1";
        yInput.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            if (!isNaN(value)) {
                point.y = value;
                currentChart.update();
            }
        });
        yValueCell.appendChild(yInput);
        row.appendChild(yValueCell);
        
        tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
}

// 创建标准数据表格
function createStandardDataTable(table, data) {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    const labelHeader = document.createElement('th');
    labelHeader.textContent = '标签';
    headerRow.appendChild(labelHeader);
    
    data.datasets.forEach((dataset, datasetIndex) => {
        const datasetHeader = document.createElement('th');
        datasetHeader.textContent = dataset.label || `数据集${datasetIndex + 1}`;
        headerRow.appendChild(datasetHeader);
    });
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    
    data.labels.forEach((label, index) => {
        const row = document.createElement('tr');
        
        const labelCell = document.createElement('td');
        labelCell.textContent = label;
        row.appendChild(labelCell);
        
        data.datasets.forEach(dataset => {
            const valueCell = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'number';
            
            if (Array.isArray(dataset.data)) {
                input.value = dataset.data[index];
                input.addEventListener('change', (e) => {
                    dataset.data[index] = Number(e.target.value);
                    if (currentChart && currentChart.update) {
                        currentChart.update();
                    }
                });
            }
            
            valueCell.appendChild(input);
            row.appendChild(valueCell);
        });
        
        tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
}

// 导航栏点击事件
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        document.querySelectorAll('.nav-item').forEach(navItem => {
            navItem.classList.remove('active');
        });
        
        item.classList.add('active');
        const chartType = item.getAttribute('data-chart');
        initChart(chartType);
    });
});

// 保存数据功能
document.getElementById('saveDataBtn').addEventListener('click', () => {
    const dataStr = JSON.stringify(chartData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const dataUrl = URL.createObjectURL(dataBlob);
    
    const downloadLink = document.createElement('a');
    downloadLink.href = dataUrl;
    downloadLink.download = `chart_data_${new Date().toISOString().slice(0,10)}.json`;
    downloadLink.click();
    
    URL.revokeObjectURL(dataUrl);
});

// 默认加载折线图
document.addEventListener('DOMContentLoaded', () => {
    initChart('line');
});