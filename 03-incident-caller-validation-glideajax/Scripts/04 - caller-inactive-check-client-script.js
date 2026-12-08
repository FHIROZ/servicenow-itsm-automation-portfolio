function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading || newValue === '') {
        return;
    }
	var ga = new GlideAjax('UserValidationUtils');
	ga.addParam('sysparm_name','validate');
	ga.addParam('sysparm_userId',newValue);
	ga.getXMLAnswer(function(answer){
		if(answer=='true'){
		}else{
			g_form.addInfoMessage('Caller is inactive choose different caller..');
			g_form.setValue('caller_id','');
		}
	})

}
// ===================================================================================================

var UserValidationUtils = Class.create();
UserValidationUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {


	validate : function(){	

		var x=this.getParameter('sysparm_userId');
		var gr = new GlideRecord('sys_user');
		gr.addQuery('sys_id',x);
		if(gr.next()){
			if(gr.getValue('active')=='1'){
				return true;
			}else{
				return false;
			}
		}
		return false;
	},

    type: 'UserValidationUtils'
});
