(function(){
	Keeper.PaneViewClass = RootClass.New({
		name: null,
		_$body : null,
		init: function(mainview, name){
			this.name = name;
			this.mainview = mainview;
			this._$body = $('<div class="pane x-viewport"/>');
			this.close();
			this.build();
			return this;
		},
		build: function(){
			//dummy
		},
		open: function(){
			this._isOpen = true;
			this._$body.show();
		},
		close: function(){
			this._isOpen = false;
			this._$body.hide();
		},
		isOpen: function(){
			return this._isOpen;
		},
		getView: function(){
			return this._$body;
		},
		PressKeyDown: function(key){
			//dummy
		}
	});
})()