if(newValue.toLowerCase().indexOf('urgent')> -1){

		g_form.setValue('priority','1');

		g_form.addInfoMessage('Urgent issue detected. Priority set to Critical.');
}

you can use .includes('urgent') instead of index.
