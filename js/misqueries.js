$(document).ready(function () {
    $("#btnOcultarParrafos").click(function () {
        $("p").hide();
    });
    $("#btnMostrarParrafos").click(function () {
        $("p").show();
    });
});

$(document).ready(function () {
    $("#btnOcultarParrafosDespacio").click(function () {
        $("p").fadeOut("slow");
    });
    $("#btnMostrarParrafosDespacio").click(function () {
        $("p").fadeIn("fast");
    });
});

$(document).ready(function () {
    $("#btnOcultarSlide").click(function () {
        $("#panel").slideUp(2000);
    });

    $("#btnMostrarSlide").click(function () {
        $("#panel").slideDown(2000);
    });
});

/*
$(document).ready(function () {
    $("#btnOcultarSlide").click(function () {
        $("p").slideUp(2000); // se oculta lentamente
    });
    $("#btnMostrarSlide").click(function () {
        $("p").slideDown(2000); // se muestra lentamente
    });
});
*/
