
(function($) {
    'use strict';

    // Initialize when document is ready
    $(document).ready(function() {
        // Initialize all charts on the page
        initCharts();
        
        // Set up event handlers
        setupEventHandlers();
    });

    /**
     * Initialize all charts on the page
     */
    function initCharts() {
        $('.bcs-chart-container').each(function() {
            const $container = $(this);
            const category = $container.data('category');
            const subcategory = $container.data('subcategory');
            const key = $container.data('key');
            const chartType = $container.data('type');
            
            // Fetch data for this chart
            fetchChartData(category, subcategory, key, function(data) {
                if (data) {
                    renderChart($container, data, chartType);
                } else {
                    $container.html('<div class="bcs-no-chart-data">No data available</div>');
                }
            });
        });
    }

    /**
     * Fetch chart data from the server
     */
    function fetchChartData(category, subcategory, key, callback) {
        $.ajax({
            url: bcsData.rest_url + 'stats/' + category,
            method: 'GET',
            data: {
                subcategory: subcategory
            },
            beforeSend: function(xhr) {
                xhr.setRequestHeader('X-WP-Nonce', bcsData.nonce);
            },
            success: function(response) {
                if (response && 
                    response[category] && 
                    response[category][subcategory] && 
                    response[category][subcategory][key]) {
                    
                    callback(response[category][subcategory][key]);
                } else {
                    callback(null);
                }
            },
            error: function(error) {
                console.error('Error fetching chart data:', error);
                callback(null);
            }
        });
    }

    /**
     * Render a chart using D3.js
     */
    function renderChart($container, data, chartType) {
        // Clear container
        $container.empty();
        
        // Get container dimensions
        const width = $container.width();
        const height = $container.height();
        
        // Adjust based on chart type
        switch (chartType) {
            case 'bar':
                renderBarChart($container, data, width, height);
                break;
            case 'line':
                renderLineChart($container, data, width, height);
                break;
            case 'pie':
                renderPieChart($container, data, width, height);
                break;
            default:
                renderBarChart($container, data, width, height);
        }
    }

    /**
     * Render a bar chart
     */
    function renderBarChart($container, data, width, height) {
        const chartData = data.data;
        const containerId = $container.attr('id');
        
        // Set up SVG
        const margin = {top: 20, right: 30, bottom: 60, left: 60};
        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;
        
        const svg = d3.select('#' + containerId)
            .append('svg')
            .attr('width', width)
            .attr('height', height)
            .attr('class', 'bcs-d3-chart')
            .append('g')
            .attr('transform', `translate(${margin.left}, ${margin.top})`);
        
        // Set up scales
        const x = d3.scaleBand()
            .domain(chartData.labels)
            .range([0, innerWidth])
            .padding(0.1);
        
        // Find max value for y scale
        let maxValue = 0;
        chartData.datasets.forEach(dataset => {
            const localMax = d3.max(dataset.data);
            if (localMax > maxValue) maxValue = localMax;
        });
        
        const y = d3.scaleLinear()
            .domain([0, maxValue * 1.1]) // Add 10% padding at top
            .range([innerHeight, 0]);
        
        // Add x axis
        svg.append('g')
            .attr('class', 'axis x-axis')
            .attr('transform', `translate(0, ${innerHeight})`)
            .call(d3.axisBottom(x))
            .selectAll('text')
            .style('text-anchor', 'end')
            .attr('dx', '-.8em')
            .attr('dy', '.15em')
            .attr('transform', 'rotate(-45)');
        
        // Add y axis
        svg.append('g')
            .attr('class', 'axis y-axis')
            .call(d3.axisLeft(y));
        
        // Add bars for each dataset
        const barWidth = x.bandwidth() / chartData.datasets.length;
        
        chartData.datasets.forEach((dataset, datasetIndex) => {
            svg.selectAll('.bar-' + datasetIndex)
                .data(dataset.data)
                .enter()
                .append('rect')
                .attr('class', 'bar bar-' + datasetIndex)
                .attr('x', (d, i) => x(chartData.labels[i]) + (barWidth * datasetIndex))
                .attr('y', d => y(d))
                .attr('width', barWidth)
                .attr('height', d => innerHeight - y(d))
                .attr('fill', getColor(datasetIndex))
                .append('title')
                .text((d, i) => `${dataset.label}: ${d}`);
        });
        
        // Add legend if multiple datasets
        if (chartData.datasets.length > 1) {
            const legend = svg.selectAll('.legend')
                .data(chartData.datasets)
                .enter()
                .append('g')
                .attr('class', 'legend')
                .attr('transform', (d, i) => `translate(0, ${innerHeight + 30 + (i * 20)})`);
            
            legend.append('rect')
                .attr('x', 0)
                .attr('width', 18)
                .attr('height', 18)
                .attr('fill', (d, i) => getColor(i));
            
            legend.append('text')
                .attr('x', 24)
                .attr('y', 9)
                .attr('dy', '.35em')
                .text(d => d.label);
        }
    }

    /**
     * Render a line chart
     */
    function renderLineChart($container, data, width, height) {
        const chartData = data.data;
        const containerId = $container.attr('id');
        
        // Set up SVG
        const margin = {top: 20, right: 30, bottom: 60, left: 60};
        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;
        
        const svg = d3.select('#' + containerId)
            .append('svg')
            .attr('width', width)
            .attr('height', height)
            .attr('class', 'bcs-d3-chart')
            .append('g')
            .attr('transform', `translate(${margin.left}, ${margin.top})`);
        
        // Set up scales
        const x = d3.scaleBand()
            .domain(chartData.labels)
            .range([0, innerWidth])
            .padding(0.1);
        
        // Find max value for y scale
        let maxValue = 0;
        chartData.datasets.forEach(dataset => {
            const localMax = d3.max(dataset.data);
            if (localMax > maxValue) maxValue = localMax;
        });
        
        const y = d3.scaleLinear()
            .domain([0, maxValue * 1.1]) // Add 10% padding at top
            .range([innerHeight, 0]);
        
        // Add x axis
        svg.append('g')
            .attr('class', 'axis x-axis')
            .attr('transform', `translate(0, ${innerHeight})`)
            .call(d3.axisBottom(x))
            .selectAll('text')
            .style('text-anchor', 'end')
            .attr('dx', '-.8em')
            .attr('dy', '.15em')
            .attr('transform', 'rotate(-45)');
        
        // Add y axis
        svg.append('g')
            .attr('class', 'axis y-axis')
            .call(d3.axisLeft(y));
        
        // Create line generator
        const line = d3.line()
            .x((d, i) => x(chartData.labels[i]) + x.bandwidth() / 2)
            .y(d => y(d));
        
        // Add lines for each dataset
        chartData.datasets.forEach((dataset, datasetIndex) => {
            // Add the line
            svg.append('path')
                .datum(dataset.data)
                .attr('class', 'line line-' + datasetIndex)
                .attr('d', line)
                .attr('stroke', getColor(datasetIndex));
            
            // Add points
            svg.selectAll('.dot-' + datasetIndex)
                .data(dataset.data)
                .enter()
                .append('circle')
                .attr('class', 'dot dot-' + datasetIndex)
                .attr('cx', (d, i) => x(chartData.labels[i]) + x.bandwidth() / 2)
                .attr('cy', d => y(d))
                .attr('r', 5)
                .attr('fill', getColor(datasetIndex))
                .append('title')
                .text((d, i) => `${dataset.label} (${chartData.labels[i]}): ${d}`);
        });
        
        // Add legend if multiple datasets
        if (chartData.datasets.length > 1) {
            const legend = svg.selectAll('.legend')
                .data(chartData.datasets)
                .enter()
                .append('g')
                .attr('class', 'legend')
                .attr('transform', (d, i) => `translate(0, ${innerHeight + 30 + (i * 20)})`);
            
            legend.append('line')
                .attr('x1', 0)
                .attr('x2', 18)
                .attr('y1', 9)
                .attr('y2', 9)
                .attr('stroke', (d, i) => getColor(i))
                .attr('stroke-width', 2);
            
            legend.append('text')
                .attr('x', 24)
                .attr('y', 9)
                .attr('dy', '.35em')
                .text(d => d.label);
        }
    }

    /**
     * Render a pie chart
     */
    function renderPieChart($container, data, width, height) {
        const chartData = data.data;
        const containerId = $container.attr('id');
        
        // Set up SVG
        const margin = {top: 20, right: 20, bottom: 40, left: 20};
        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;
        const radius = Math.min(innerWidth, innerHeight) / 2;
        
        const svg = d3.select('#' + containerId)
            .append('svg')
            .attr('width', width)
            .attr('height', height)
            .attr('class', 'bcs-d3-chart')
            .append('g')
            .attr('transform', `translate(${width / 2}, ${height / 2 - 10})`);
        
        // Use the first dataset for pie chart
        const dataset = chartData.datasets[0];
        
        // Create pie generator
        const pie = d3.pie()
            .value(d => d);
        
        const pieData = pie(dataset.data);
        
        // Create arc generator
        const arc = d3.arc()
            .innerRadius(0)
            .outerRadius(radius);
        
        // Add arcs
        svg.selectAll('.arc')
            .data(pieData)
            .enter()
            .append('path')
            .attr('class', 'arc')
            .attr('d', arc)
            .attr('fill', (d, i) => getColor(i))
            .append('title')
            .text((d, i) => `${chartData.labels[i]}: ${d.data}`);
        
        // Add legend
        const legendRectSize = 18;
        const legendSpacing = 4;
        
        const legend = svg.selectAll('.legend')
            .data(pieData)
            .enter()
            .append('g')
            .attr('class', 'legend')
            .attr('transform', function(d, i) {
                const height = legendRectSize + legendSpacing;
                const offset = height * chartData.labels.length / 2;
                const x = radius + 10;
                const y = (i * height) - offset;
                return `translate(${x}, ${y})`;
            });
        
        legend.append('rect')
            .attr('width', legendRectSize)
            .attr('height', legendRectSize)
            .style('fill', (d, i) => getColor(i));
        
        legend.append('text')
            .attr('x', legendRectSize + legendSpacing)
            .attr('y', legendRectSize - legendSpacing)
            .text((d, i) => {
                // Truncate long labels
                const label = chartData.labels[i];
                return label.length > 15 ? label.substring(0, 15) + '...' : label;
            });
    }

    /**
     * Get color for chart elements
     */
    function getColor(index) {
        const colors = [
            '#3498db', // Blue
            '#e74c3c', // Red
            '#2ecc71', // Green
            '#f39c12', // Orange
            '#9b59b6', // Purple
            '#1abc9c', // Turquoise
            '#34495e', // Dark Blue
            '#d35400', // Dark Orange
            '#c0392b', // Dark Red
            '#16a085'  // Dark Turquoise
        ];
        
        return colors[index % colors.length];
    }

    /**
     * Set up event handlers for admin pages
     */
    function setupEventHandlers() {
        // Update all data
        $('#bcs-update-all, #bcs-update-all-data').on('click', function() {
            const $button = $(this);
            const $spinner = $button.next('.bcs-spinner');
            
            $button.prop('disabled', true);
            $spinner.addClass('is-active');
            
            $.ajax({
                url: bcsData.ajax_url,
                method: 'POST',
                data: {
                    action: 'bcs_manual_update',
                    update: 'all',
                    nonce: bcsData.nonce
                },
                success: function(response) {
                    if (response.success) {
                        alert(response.data.message);
                        location.reload();
                    } else {
                        alert(response.data.message);
                    }
                },
                error: function() {
                    alert('An error occurred. Please try again.');
                },
                complete: function() {
                    $button.prop('disabled', false);
                    $spinner.removeClass('is-active');
                }
            });
        });
        
        // Update specific category
        $('.bcs-update-category').on('click', function() {
            const $button = $(this);
            const $spinner = $button.next('.bcs-spinner');
            const category = $button.data('category');
            
            $button.prop('disabled', true);
            $spinner.addClass('is-active');
            
            $.ajax({
                url: bcsData.ajax_url,
                method: 'POST',
                data: {
                    action: 'bcs_manual_update',
                    update: category,
                    nonce: bcsData.nonce
                },
                success: function(response) {
                    if (response.success) {
                        alert(response.data.message);
                        location.reload();
                    } else {
                        alert(response.data.message);
                    }
                },
                error: function() {
                    alert('An error occurred. Please try again.');
                },
                complete: function() {
                    $button.prop('disabled', false);
                    $spinner.removeClass('is-active');
                }
            });
        });
        
        // Export data
        $('#bcs-export-form').on('submit', function(e) {
            e.preventDefault();
            
            const $form = $(this);
            const $spinner = $form.find('.bcs-spinner');
            const category = $form.find('select[name="category"]').val();
            
            $form.find('button').prop('disabled', true);
            $spinner.addClass('is-active');
            
            $.ajax({
                url: bcsData.ajax_url,
                method: 'POST',
                data: {
                    action: 'bcs_export_data',
                    category: category,
                    nonce: bcsData.nonce
                },
                success: function(response) {
                    if (response.success) {
                        // Create a download link and click it
                        const $link = $('<a>')
                            .attr('href', response.data.file_url)
                            .attr('download', '')
                            .appendTo('body');
                        
                        $link[0].click();
                        $link.remove();
                    } else {
                        alert(response.data.message);
                    }
                },
                error: function() {
                    alert('An error occurred during export. Please try again.');
                },
                complete: function() {
                    $form.find('button').prop('disabled', false);
                    $spinner.removeClass('is-active');
                }
            });
        });
        
        // Single statistic export
        $('.bcs-export-single').on('click', function() {
            const $button = $(this);
            const category = $button.data('category');
            const subcategory = $button.data('subcategory');
            
            // Trigger the export with specific category/subcategory
            $.ajax({
                url: bcsData.ajax_url,
                method: 'POST',
                data: {
                    action: 'bcs_export_data',
                    category: category,
                    subcategory: subcategory,
                    nonce: bcsData.nonce
                },
                success: function(response) {
                    if (response.success) {
                        // Create a download link and click it
                        const $link = $('<a>')
                            .attr('href', response.data.file_url)
                            .attr('download', '')
                            .appendTo('body');
                        
                        $link[0].click();
                        $link.remove();
                    } else {
                        alert(response.data.message);
                    }
                },
                error: function() {
                    alert('An error occurred during export. Please try again.');
                }
            });
        });
    }

})(jQuery);
