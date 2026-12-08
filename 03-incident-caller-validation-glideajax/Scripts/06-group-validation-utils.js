var GroupValidationUtils = Class.create();
GroupValidationUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {
    validate: function() {
        var groupID = this.getParameter('sysparm_value');
        // Check whether sys_id is empty
        if (!groupID) {
            return 'false';
        }
        var gr = new GlideRecord('sys_user_group');
        // Check whether the group exists
        if (gr.get(groupID)) {
            // Check whether the group is active
            if (gr.getValue('active') == '1') {
                return 'true';
            } else {
                return 'false';
            }
        }
        // Group does not exist
        return 'false';
    },
    type: 'GroupValidationUtils'
});
