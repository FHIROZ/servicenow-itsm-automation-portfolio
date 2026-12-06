  if(current.getValue('priority')=='1' && current.assignment_group.nil()){

		gs.addErrorMessage("critical Inc must have a assignment Group!!");
		
		current.setAbortAction(true);
	}
