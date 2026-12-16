const output = document.querySelector("#forecast");
const refresh = document.querySelector("#refresh");
async function weather() {
  refresh.disabled = true;
  output.textContent = "Перевіряємо погоду…";
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=49.85&longitude=24.02&current=temperature_2m,precipitation&timezone=Europe%2FKyiv", {signal: AbortSignal.timeout(9000)});
    if (!response.ok) throw new Error("Weather unavailable");
    const {current} = await response.json();
    if (![current.temperature_2m, current.precipitation].every(Number.isFinite)) throw new Error("Missing data");
    const rain = current.precipitation > 0 ? "є опади" : "без опадів";
    output.textContent = current.time.slice(11,16) + " · " + Math.round(current.temperature_2m) + " °C · " + rain;
  } catch {
    output.textContent = "Погода тимчасово недоступна. Спробуй ще раз.";
  } finally {
    refresh.disabled = false;
  }
}
refresh.addEventListener("click", weather);
weather();
