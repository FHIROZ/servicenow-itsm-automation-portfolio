(function process(request, response) {

   var data = request.body.data;

   if(!data){
	response.setStatus(400);
	response.setBody({
		message :"request body is missing"
	});
	return;
   }

   var ticketID = data.external_ticket_id;
   var worknote = data.worknote;

   if(!ticketID || !worknote){
	response.setStatus(400);
	response.setBody({
		message : "Required fields are missing"
	});
	return;
   }	

   var gr = new GlideRecord('incident');

   gr.addQuery('correlation_id',ticketID);

   gr.query();

   if(!gr.next()){
	response.setStatus(400);
	response.setBody({
		message : "Incident not found"
	});
	return;
   }

   gr.work_notes=worknote;

	var incID = gr.update();

	if(!incID){
		response.setStatus(500);
		response.setBody({
			message:"failed to update incident"
		});
		return;
	}

	response.setStatus(200);
	response.setBody({
		message: "Work note added successfully",
		number : gr.getValue('number'),
		sys_id : incID
	});

})(request, response);
