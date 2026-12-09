var UserValidationUtils = Class.create();
UserValidationUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {
    isInActive: function() {
        var sysID = this.getParameter('sysparm_value');
        var gr = new GlideRecord('sys_user');
        if (gr.get(sysID)) {
            if (gr.getValue('active') == '0') {
                return true;
            }
        }
        return false;
    },
  
    hasNoManager: function() {
        var sysID = this.getParameter('sysparm_value');
        var gr = new GlideRecord('sys_user');
        if (gr.get(sysID)) {
            if (gr.manager.nil()) {
                return true;
            }
        }
        return false;
    },

    hasNoDepartment: function() {
        var sysID = this.getParameter('sysparm_value');
        var gr = new GlideRecord('sys_user');
        if (gr.get(sysID)) {
            if (gr.department.nil()) {
                return true;
            }
        }
        return false;
    },
  
    hasActiveIncident: function() {
        var sysID = this.getParameter('sysparm_value');
        var gr = new GlideRecord('incident');
        gr.addQuery('caller_id', sysID);
        gr.addQuery('active', true);
        gr.setLimit(1);
        gr.query();
        if (gr.next()) {
            return true;
        }
        return false;
    },
  
    validateCaller: function() {
        var result = {
            inactive: this.isInActive(),
            noManager: this.hasNoManager(),
            noDepartment: this.hasNoDepartment(),
            activeIncident: this.hasActiveIncident()
        };
        return JSON.stringify(result);
    },
    type: 'UserValidationUtils'
});

//===============================================================================================================

  function onChange(control, oldValue, newValue, isLoading, isTemplate) {

    if (isLoading || newValue === '') {
        return;
    }

    var ga = new GlideAjax('UserValidationUtils');

    // MODIFIED: Instead of passing four method names,
    // call one method that performs all validations.

    ga.addParam('sysparm_name', 'validateCaller');

    // MODIFIED: Pass the caller sys_id only once.

    ga.addParam('sysparm_value', newValue);

    ga.getXMLAnswer(function(answer) {

        // ADDED: Ignore outdated responses when
        // the caller changes before the server responds.

        if (g_form.getValue('caller_id') != newValue) {
            return;
        }

        // ADDED: Check whether a response is received.

        if (!answer) {
            return;
        }

        // ADDED: Convert JSON string into JavaScript object.

        var result = JSON.parse(answer);

        // ADDED: Check inactive caller.

        if (result.inactive) {

            g_form.addErrorMessage('Caller is inactive.');

            // MODIFIED: Use g_form instead of ga
            // to modify or clear form fields.

            g_form.clearValue('caller_id');

            return;
        }

        // ADDED: Check missing manager.

        if (result.noManager) {

            g_form.addInfoMessage(
                'Caller has no manager assigned.'
            );
        }

        // ADDED: Check missing department.

        if (result.noDepartment) {

            g_form.addInfoMessage(
                'Caller has no department assigned.'
            );
        }

        // ADDED: Check existing active incidents.

        if (result.activeIncident) {

            g_form.addInfoMessage(
                'Caller already has an active incident.'
            );
        }
    });
}
