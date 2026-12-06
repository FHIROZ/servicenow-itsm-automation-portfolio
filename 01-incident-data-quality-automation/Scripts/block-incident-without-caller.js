if(current.caller_id.nil()){
		
		gs.addErrorMessage('caller required..');

		current.setAbortAction(true);
}
