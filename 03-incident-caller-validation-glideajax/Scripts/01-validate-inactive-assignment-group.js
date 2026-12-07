function onChange(control, oldValue, newValue, isLoading, isTemplate) {

    if (isLoading || newValue === '') {
        return;
    }

    var sysID = g_form.getValue('assignment_group');

    var ga = new GlideAjax('GroupValidationUtils');

    ga.addParam('sysparm_name', 'validate');

    ga.addParam('sysparm_value', sysID);

    ga.getXMLAnswer(function(answer) {

       
        if (g_form.getValue('assignment_group') != sysID) {
            return;
        }
        if (answer == 'true') {

            // Allow the selected group

        } else {

            g_form.addErrorMessage(
                'The selected assignment group is inactive or invalid.'
            );

            g_form.clearValue('assignment_group');
        }
    });
}

============================================================================================================

  var GroupValidationUtils = Class.create();
GroupValidationUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {


	validate : function(){

		var x = this.getParameter('sysparm_value');

		var gr = new GlideRecord('sys_user_group');
		gr.addQuery('sys_id',x);

		gr.setLimit(1);

		gr.query();

		if(gr.next()){

			if(gr.getValue('active')=='1'){

				return true;
			}else{

				return false;
			}
		}
		return false;
	},

    type: 'GroupValidationUtils'
});
