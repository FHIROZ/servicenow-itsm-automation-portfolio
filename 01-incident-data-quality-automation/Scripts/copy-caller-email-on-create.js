if(current.caller_id){
  var user = new GlideRecord('sys_user');

  if(user.get(current.caller_id)){
    current.short_description = user.getValue('email');
    
  }
}
