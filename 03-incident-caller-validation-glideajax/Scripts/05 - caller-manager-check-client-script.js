function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || newValue === '') {
        return;
    }
    var ga = new GlideAjax('UserValidationUtils');
    ga.addParam('sysparm_name', 'hasManager')
    ga.addParam('sysparm_userId', newValue);
    ga.getXMLAnswer(function(answer) {
        if (g_form.getValue('caller_id') != newValue) {
            return;
        }
        if (answer == 'false') 
            g_form.addInfoMessage('Caller has no manager assigned.');
        }
    });
}
// ====================================================================================

hasManager: function() {
    var x = this.getParameter('sysparm_userId');
    var gr = new GlideRecord('sys_user');
    gr.addQuery('sys_id', x);
    gr.query(); // ADDED
    if (gr.next()) {
        if (gr.getValue('manager')) {
            return 'true';
        } else {
            return 'false';
        }
    
    return 'false';
},
