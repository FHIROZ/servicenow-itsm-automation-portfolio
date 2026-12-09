(function process(request, response) {

    var data = request.body.data;

    // ADDED: Check whether request body exists
    if (!data) {

        response.setStatus(400);

        response.setBody({
            message: "Request body is missing"
        });

        return;
    }

    var shortdesc = data.short_description;

    var email = data.caller_email;

    var priority = data.priority;

    // Your required field validation is correct
    if (!shortdesc || !email || !priority) {

        response.setStatus(400);

        response.setBody({
            message: "Required fields are missing"
        });

        return;
    }

    // Find caller using email
    var user = new GlideRecord('sys_user');

    user.addQuery('email', email);

    user.query();

    // ADDED: Check whether caller exists
    // next() moves to the retrieved user record

    if (!user.next()) {

        response.setStatus(404);

        response.setBody({
            message: "Caller not found"
        });

        return;
    }

    // ADDED: Retrieve caller's sys_id
    var callerID = user.getUniqueValue();

    // Create Incident
    var gr = new GlideRecord('incident');

    gr.initialize();

    // MODIFIED: Corrected assignment direction
    gr.short_description = shortdesc;

    // MODIFIED: Assign caller sys_id instead of email
    gr.caller_id = callerID;

    // MODIFIED: Assign received priority
    gr.priority = priority;

    var incID = gr.insert();

    // ADDED: Check whether insertion was successful
    if (!incID) {

        response.setStatus(500);

        response.setBody({
            message: "Failed to create incident"
        });

        return;
    }

    // Your success response is correct
    response.setStatus(201);

    response.setBody({
        message: "Incident created successfully",
        sys_id: incID,
        number: gr.getValue('number')
    });

})(request, response);
