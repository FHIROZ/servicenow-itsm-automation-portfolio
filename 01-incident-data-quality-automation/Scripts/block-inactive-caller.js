(function executeRule(current, previous) {

    if (current.caller_id.active == false) {

        gs.addErrorMessage('The selected caller is inactive. Please select an active caller.');

        current.setAbortAction(true);
    }

})(current, previous);
