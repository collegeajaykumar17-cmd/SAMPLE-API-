$(document).ready(function () {

    

    $("#quoteBtn").click(function () {

        let id = $("#ids").val()

        $.ajax({
            url: `https://dummyjson.com/quotes/${id}`,
            type: "GET",
            success: function (data) {
                console.log(data)

                $("#output").html(`
                    <p><strong>"${data.quote}"</strong></p>
                    <br>
                    <p>- ${data.author}</p>
                `);

            },
            error: function () {

                $("#output").html(
                    "<p>Failed to load quote. Please try again.</p>"
                );

            }
        });

    });

});