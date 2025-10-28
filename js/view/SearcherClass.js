(function(){
	Keeper.SearcherClass = RootClass.New({
		main: null,
		init: function(mainview){
			this.mainview = mainview;
//			return this.__super('init',arguments);
			return this;
		},
		/**
		 * @param {Object} cond search conditions 
		 * @param {Object} [cond.<cond_name>] cond_name is key in db. contain object  
		 * @param {Object} [cond.<cond_name>.val] val search value  
		 * @param {Object} [cond.<cond_name>.type='='] type of search [=,like]  
		 */
		search: function(cond){
			var db = Keeper.getDB();
			var data = db.getData();
			var found = data;
			
			for(var param in cond){
				var value = cond[param].val;
				var type = cond[param].type || '=';
				
				var fnd_param = [];
				for(var i in found){
					var dia = found[i];
					switch (type) {
					  	case '=':
					  		if(dia[param] == value){
					  			fnd_param.push(dia)
					  		} 
				  		break;
					  	case 'like':
					  		if(dia[param].toLowerCase().indexOf(value.toLowerCase()) !== -1){
					  			fnd_param.push(dia)
					  		}
					    break;
					}
				}
				
				found = fnd_param;
			}
			return found;
		},

	});
})()