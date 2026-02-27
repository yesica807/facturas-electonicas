window.onload = function () {

    JsBarcode("#barcode", "895358801800531386472623", {
        format: "CODE128",
        width: 80,
        height: 80,
        displayValue: true
    });

};

    // Usamos el número de factura para el código de barras
    JsBarcode("#barcode", "FTTM-20361", {
        format: "CODE128",
        lineColor: "#000",
        width: 2,
        height: 50,
        displayValue: true // Esto pone el número debajo de las barras
    });
