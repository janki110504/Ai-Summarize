async function summarize(){

    let text = document.getElementById("inputText").value;
    
    let response = await fetch("/summarize",{
    method:"POST",
    headers:{
    "Content-Type":"application/json"
    },
    body:JSON.stringify({text:text})
    });
    
    let data = await response.json();
    
    /* show bullet summary */
    
    let summaryHTML = "<ul>";
    
    data.summary.forEach(sentence=>{
    summaryHTML += "<li class='highlight'>"+sentence+"</li>";
    });
    
    summaryHTML += "</ul>";
    
    document.getElementById("summaryBox").innerHTML = summaryHTML;
    
    /* show keywords */
    
    document.getElementById("keywords").innerHTML = data.keywords.join(", ");
    
    }
    
    /* copy summary */
    
    function copySummary(){
    
    let text = document.getElementById("summaryBox").innerText;
    
    navigator.clipboard.writeText(text);
    
    alert("Summary copied!");
    
    }