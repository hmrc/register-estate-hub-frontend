
document.addEventListener('DOMContentLoaded', function () {

    const printButton = document.getElementById("print-button");

    if (!printButton) {
        return;
    }

    printButton.addEventListener("click", print);

    // required because using just "window.print()" in the above event listener causes it to fire on page load
    function print() {
        window.print();
    }

    function beforePrintCall() {
        printButton.removeEventListener("click", print);

        const noDetails = document.querySelectorAll('.no-details');

        if (noDetails.length > 0) {

            // store current focussed element to return focus to later
            const focusedElement = document.activeElement;

            // Store scroll position
            const scrollPos = window.pageYOffset;

            // Open details elements that are not marked with the open class
            document.querySelectorAll('details:not(.open)').forEach(function (detail) {
                detail.open = true;
            });

            // blur focus off current element in case original cannot take focus back
            document.activeElement.blur();
            // return focus if possible
            focusedElement.focus();
            // return to scroll pos
            window.scrollTo(0, scrollPos);

        } else {

            // Open all details elements for printing
            document.querySelectorAll('details').forEach(function (detail) {
                detail.open = true;
            });
        }
    }

    function afterPrintCall() {

        const noDetails = document.querySelectorAll('.no-details');

        if (noDetails.length > 0) {

            // store current focussed element to return focus to later
            const focusedElement = document.activeElement;

            // Store scroll position
            const scrollPos = window.pageYOffset;

            // Restore details elements to their original state
            document.querySelectorAll('details').forEach(function (detail) {
                detail.open = false;
            });

            // blur focus off current element in case original cannot take focus back
            document.activeElement.blur();
            focusedElement.focus();
            window.scrollTo(0, scrollPos);

        } else {

            // Close all details elements
            document.querySelectorAll('details').forEach(function (detail) {
                detail.open = false;
            });
        }

        printButton.addEventListener("click", print);
    }

    function handlePrintMediaChange(mql) {
        if (mql.matches) {
            beforePrintCall();
        } else {
            afterPrintCall();
        }
    }

    // Chrome and other browsers supporting matchMedia
    if (typeof window.matchMedia !== 'undefined') {

        const mediaQueryList = window.matchMedia('print');

        if (mediaQueryList.addEventListener) {
            mediaQueryList.addEventListener('change', handlePrintMediaChange);
        } else {
            // Older browser compatibility
            mediaQueryList.addListener(handlePrintMediaChange);
        }
    }

    // Firefox and IE print events
    window.onbeforeprint = function () {
        beforePrintCall();
    };

    window.onafterprint = function () {
        afterPrintCall();
    };

});