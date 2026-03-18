$('#sort').sortable();

/*$(function(){
    $('#accordition').accordion();
});*/

$(function(){
    $('#accordition').accordion(
        {
            collapsible: true
        }
    );
});

$('#tabs').tabs();

$(function(){
    $('#tabs').tabs(
        {
            collapsible: true
        }
    );
});

$(function(){
    $('#resizableBox').resizable();
});

$(function(){
    $('#draggable').draggable();
    $('#droppable').droppable({
        drop: function(){
            $(this).html("dropped");
            $(this).css("background-color","red");
        }
    });
});

$(function(){
    $('#datepicker').datepicker();
});
