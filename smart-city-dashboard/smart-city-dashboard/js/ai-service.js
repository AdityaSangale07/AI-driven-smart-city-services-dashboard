async function getAIPrediction(category) {
    const outputElement = document.getElementById(category + "-ai");
    if (!outputElement) return;

    outputElement.innerHTML = `<div class="spinner-border spinner-border-sm text-info" role="status"></div> AI is analyzing city patterns...`;

    const demoResponses = {
        'traffic': "AI Analysis: Congestion is peaking at 85%. Recommend adjusting signal timing on Highway 101 for 30 seconds extra green light.",
        'air-quality': "AI Analysis: AQI is currently 38 (Good). No health restrictions required for outdoor activities today.",
        'energy': "AI Analysis: Current load 1393 MW. AI predicts a 15% surge during evening peak; balancing battery discharge cycles.",
        'waste': "AI Analysis: North Sector bins are at 82% capacity. Rerouting Truck #12 for immediate collection to prevent overflow."
    };
    setTimeout(() => {
        outputElement.innerText = demoResponses[category] || "System operational. No immediate action required.";
    }, 1500);
}