function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || newValue == '') {
        return;
    }

    var ga = new GlideAjax('UserValidationUtils');
    ga.addParam('sysparm_name', 'hasNoDepartment');
    ga.addParam('sysparm_user_id', newValue);

    ga.getXMLAnswer(function(answer) {
        if (answer == 'true') {
            g_form.addInfoMessage('Caller has no department assigned.');
        }
    });
}v
// ================================================================================================

hasNoDepartment: function() {

    var userID = this.getParameter('sysparm_user_id');

    var gr = new GlideRecord('sys_user');

    if (gr.get(userID)) {

        if (gr.department.nil()) {

            return 'true';

        } else {

            return 'false';
        }
    }

    return 'false';
},
