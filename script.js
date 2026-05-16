const ctx =
document.getElementById("mypiechart");
new Chart (ctx, {
    type: 'pie',
    data: {
        labels :["bca","it","cs"],
        datasets:[{
          data: [3,2,1],
          backgroundColor:[
            "blue",
            "red",
            "orange"
        ]
        }]
    },
    options:{
      plugins:{
        legend:{
          position:"bottom"
        }
      }
    }
});



