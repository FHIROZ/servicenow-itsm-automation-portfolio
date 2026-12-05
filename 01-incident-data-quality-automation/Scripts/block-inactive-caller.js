(function executeRule(current, previous) {

    if (current.caller_id.active == false) {

        gs.addErrorMessage('The selected caller is inactive. Please select an active caller.');

        current.setAbortAction(true);
    }

})(current, previous);


//===================================================================================================
// 2nd way


(function executeRule(current, previous) {

    if(current.caller_id){
		
		var gr = new GlideRecord('sys_user');

		if(gr.get(current.caller_id) &&  gr.getValue('active')==false){

			gs.addErrorMessage('User is not active, select another user..');

			current.setAbortAction(true);

		}
	}

})(current, previous);
