document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll("#grunt_raffle").addEventListener('submit', 
        function(even) {
        even.preventDefault();

        let maximum_number_raffle = document.getElementById("maximum-number").value;
        maximum_number = parseInt(maximum_number_raffle);
        
        let random_number_raffle = Math.random() * maximum_number_raffle;
        random_number_raffle = Math.round(random_number_raffle + 1); 

        // alert("Show Random Nubmer => " + random_number);

        document.getElementById("value-result").innerText = random_number_raffle;
    })
})