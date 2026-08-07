Papa.parse("Agriculture_Data_Cleaned.csv", {
    download: true,
    header: true,
    dynamicTyping: true,

    complete: function(results) {

        const data = results.data.filter(row => row["Invoice ID"]);

        let totalRevenue = 0;
        let totalQuantity = 0;

        // Store total sales for each seed type
        let seedSales = {};
        let salespersonSales = {};
        let paymentData = {};
        let dailySales = {};
        let brandSeason = {};
        let quantityBySeed = {};



        data.forEach(function(row){

            let sale = Number(row["Total"]) || 0;
            let qty = Number(row["Qty (kg)"]) || 0;
            let seed = row["Seed Type"];
            let salesperson = row["Salesperson"];
            let payment = row["Payment"];
            let date = row["Date"];
            let brand = row["Brand"];
            let season = row["Season"];
            


            totalRevenue += sale;
            totalQuantity += qty;

            if(seedSales[seed]){
                seedSales[seed] += sale;
            }else{
                seedSales[seed] = sale;
            }

        
            

        if (salespersonSales[salesperson]) {
            salespersonSales[salesperson] += sale;
        }else {
            salespersonSales[salesperson] = sale;
        }
       
            if (paymentData[payment]) {
                paymentData[payment]++;
            } else {
                paymentData[payment] = 1;
            }
            if (dailySales[date]) {
                dailySales[date] += sale;
            } else {
                dailySales[date] = sale;
            }
            if (!brandSeason[brand]) {
                brandSeason[brand] = {
                    Kharif: 0,
                    Rabi: 0,
                    Zaid: 0
                };
            }

            brandSeason[brand][season] += sale;

            
            if (paymentData[payment]) {
                paymentData[payment]++;
            } else {
                paymentData[payment] = 1;
            }
            if (dailySales[date]) {
                dailySales[date] += sale;
            } else {
                dailySales[date] = sale;
            }
            if (quantityBySeed[seed]) {
                quantityBySeed[seed] += qty;
            } else {
                quantityBySeed[seed] = qty;
            }


       });     

      
        

        

        let totalOrders = data.length;
        let averageSale = totalRevenue / totalOrders;

        // KPI Cards
        document.getElementById("totalRevenue").innerHTML =
            "₹" + totalRevenue.toLocaleString("en-IN");

        document.getElementById("totalOrders").innerHTML =
            totalOrders;

        document.getElementById("averageSale").innerHTML =
            "₹" + averageSale.toFixed(2);

        document.getElementById("totalQuantity").innerHTML =
            totalQuantity + " kg";

        // Column Chart
        const labels = Object.keys(seedSales);
        const values = Object.values(seedSales);

        new Chart(document.getElementById("seedChart"),{

            type:"bar",

            data:{

                labels:labels,

                datasets:[{

                    label:"Sales (₹)",

                    data:values,

                    borderWidth:1

                }]

            },

            options:{

                responsive:true,

                plugins:{
                    legend:{
                        display:false
                    }
                },

                scales:{
                    y:{
                        beginAtZero:true
                    }
                }

            }

        });
        const salesLabels = Object.keys(salespersonSales);
        const salesValues = Object.values(salespersonSales);

new Chart(document.getElementById("salespersonChart"), {

    type: "bar",

    data: {
        labels: salesLabels,
        datasets: [{
            label: "Revenue (₹)",
            data: salesValues,
            borderWidth: 1
        }]
    },

    options: {
        indexAxis: "y",
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                beginAtZero: true
            }
        }
    }

});
const paymentLabels = Object.keys(paymentData);
const paymentValues = Object.values(paymentData);

new Chart(document.getElementById("paymentChart"), {

    type: "pie",

    data: {
        labels: paymentLabels,
        datasets: [{
            data: paymentValues
        }]
    },

    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }

});
const dateLabels = Object.keys(dailySales);
const dateValues = Object.values(dailySales);

new Chart(document.getElementById("dailySalesChart"), {

    type: "line",

    data: {
        labels: dateLabels,
        datasets: [{
            label: "Daily Sales (₹)",
            data: dateValues,
            fill: false,
            tension: 0.3
        }]
    },

    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }

});
const brands = Object.keys(brandSeason);

const kharifSales = brands.map(b => brandSeason[b].Kharif);
const rabiSales = brands.map(b => brandSeason[b].Rabi);
const zaidSales = brands.map(b => brandSeason[b].Zaid);

new Chart(document.getElementById("brandSeasonChart"), {

    type: "bar",

    data: {
        labels: brands,
        datasets: [

            {
                label: "Kharif",
                data: kharifSales
            },

            {
                label: "Rabi",
                data: rabiSales
            },

            {
                label: "Zaid",
                data: zaidSales
            }

        ]
    },

    options: {

        responsive: true,

        scales: {

            x: {
                stacked: true
            },

            y: {
                stacked: true,
                beginAtZero: true
            }

        }

    }

});
const quantityLabels = Object.keys(quantityBySeed);
const quantityValues = Object.values(quantityBySeed);

new Chart(document.getElementById("quantityChart"), {
    type: "doughnut",
    data: {
        labels: quantityLabels,
        datasets: [{
            data: quantityValues
        }]
    }
});

    }

});
