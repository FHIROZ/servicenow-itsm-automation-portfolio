function onChange(control, oldValue, newValue, isLoading, isTemplate) {

    if (isLoading || newValue == '') {
        return;
    }

    var ga = new GlideAjax('UserValidationUtils');

    ga.addParam('sysparm_name', 'hasActiveIncident');

    ga.addParam('sysparm_user_id', newValue);

    ga.getXMLAnswer(function(answer) {

        // Ignore the response if the caller has changed
        if (g_form.getValue('caller_id') != newValue) {
            return;
        }

        if (answer == 'true') {

            g_form.addInfoMessage(
                'Caller already has an active incident.'
            );
        }
    });
}


// =============================================================================================================
var UserValidationUtils = Class.create();
UserValidationUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {

    hasActiveIncident: function() {

        // Retrieve caller sys_id from Client Script
        var userID = this.getParameter('sysparm_user_id');

        if (!userID) {
            return 'false';
        }

        // Query Incident table
        var gr = new GlideRecord('incident');

        // Check incidents belonging to selected caller
        gr.addQuery('caller_id', userID);

        // Retrieve only active incidents
        gr.addQuery('active', true);

        // One matching record is sufficient
        gr.setLimit(1);

        gr.query();

        if (gr.next()) {
            return 'true';
        } else {
            return 'false';
        }
    },

    type: 'UserValidationUtils'
});
