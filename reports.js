const reportsDiv = document.getElementById("reports");

let history = JSON.parse(localStorage.getItem("history")) || [];

renderHistory();

function renderHistory(){

    reportsDiv.innerHTML="";

    if(history.length===0){

        reportsDiv.innerHTML="<h2>No Reports Found</h2>";

        return;

    }

    history.reverse().forEach((report,index)=>{

        const card=document.createElement("div");

        card.className="reportCard";

        card.innerHTML=`

        <h3>${report.date}</h3>

        <p>Total : ₹${report.total}</p>

        <button onclick="viewReport(${history.length-1-index})">
        View
        </button>

        <button onclick="shareReport(${history.length-1-index})">
        Share
        </button>

        <button onclick="deleteReport(${history.length-1-index})">
        Delete
        </button>

        `;

        reportsDiv.appendChild(card);

    });

}