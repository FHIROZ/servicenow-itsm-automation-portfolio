if(g_form.getValue('priority')=='1' && g_form.getValue('assignment_group')==''){

  g_form.addInfoMessage("Assignment Group should be assigned for critical Incidents!!");

   return false;
  
}
