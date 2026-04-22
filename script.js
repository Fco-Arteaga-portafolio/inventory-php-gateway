document.addEventListener('DOMContentLoaded', () => {
    const rfcSlider = document.getElementById('rfc-range');
    const macSlider = document.getElementById('mac-range');
    const rfcLabel = document.getElementById('rfc-num');
    const macLabel = document.getElementById('mac-num');
    
    // Resultados en pantalla
    const subtotalText = document.getElementById('st-val');
    const saveText = document.getElementById('sv-val');
    const totalText = document.getElementById('tt-val');

    if (rfcSlider && macSlider) {
        const calcularPrecioFinal = () => {
            // PRECIOS CON IVA INCLUIDO (16%)
            const BASE_IVA = 1200 * 1.16; // $1,392.00
            const RFC_IVA = 240 * 1.16;   // $278.40
            const MAC_IVA = 300 * 1.16;   // $348.00

            const nRfc = parseInt(rfcSlider.value);
            const nMac = parseInt(macSlider.value);

            // Descuento progresivo (1% por unidad adicional, tope 45%)
            let pct = (nRfc > 1) ? (nRfc * 0.01) : 0;
            if (pct > 0.45) pct = 0.45;

            const rfcBruto = nRfc * RFC_IVA;
            const ahorro = rfcBruto * pct;
            const subtotal = BASE_IVA + rfcBruto + (nMac * MAC_IVA);
            const totalFinal = subtotal - ahorro;

            // Actualizar interfaz
            rfcLabel.innerText = nRfc;
            macLabel.innerText = nMac;
            const ahorroTag = document.getElementById('rfc-save-tag');
            if(ahorroTag) ahorroTag.innerText = `Ahorro por volumen: ${(pct * 100).toFixed(0)}%`;

            // Formato de moneda
            const fmt = new Intl.NumberFormat('es-MX', { 
                style: 'currency', 
                currency: 'MXN' 
            });

            subtotalText.innerText = fmt.format(subtotal);
            saveText.innerText = `-${fmt.format(ahorro)}`;
            totalText.innerText = fmt.format(totalFinal);
        };

        rfcSlider.oninput = calcularPrecioFinal;
        macSlider.oninput = calcularPrecioFinal;
        calcularPrecioFinal();
    }
});