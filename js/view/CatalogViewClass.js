(function(){
	Keeper.CatalogViewClass = Keeper.PaneViewClass.New({
		showcase: null,
		_curCat: null,
		build: function(){
			this._$body.addClass('catalog_view');
			this.searcher = Keeper.SearcherClass.New().init(this.mainview);
			this.$catList = $('<div class="catList">');
			this.$showcase = $('<div class="showcase">').hide();
			this._$body.append(this.$catList)
			this._$body.append(this.$showcase)
			
			this.showcase = Keeper.ShowcaseViewClass.New().init(this.$showcase, this.mainview.getControl());
		},
		buildCatEntry: function(cat, num){
			var that = this;
			var $cat = $('<div/>').addClass('cat_entry').addClass('x-sel')
				.append($('<span/>').text(cat))
				.append($('<span/>').text(' ('+num+')'));
			$cat.on('click', function(){
				that.showCat(cat, $cat);
			});
			
			var $holder = $('<div class="x-holder"/>').append($cat);
			return $holder; 
		},
		buildCatList: function(){
			var that = this;
			if(that._catListReady){
				return;
			}
			
			var list = Keeper.getDB();
			var cats = list.getCategories();
			$.each(cats, function(cat, num){
				that.$catList.append(that.buildCatEntry(cat,num));
			});
			
			that._catListReady = true;
		},
		open: function(){
			this.__super('open',arguments);
			this.buildCatList();
//			this.$catList.show();
//			this.$showcase.hide();
			this.showCatList();
		},
		showCat: function(c, $btn){
			this.$catList.hide();
			this.$showcase.show();
			this.$showcase.empty();
			var found = this.searcher.search({cat: {val: c}});
			//display found
			this.showcase.render(found);
			if(this.mainview.selHasSelected()){
				this.mainview.selSelected(this.showcase.getFirstSelectable());
			}
			this._curCat = $btn;
		},
		showCatList: function(){
			if(this._curCat){
				if(this.mainview.selHasSelected()){
					this.mainview.selSelected(this._curCat);
				}
			}
			this.$catList.show();
			this.$showcase.hide();
			this._curCat = null;
		},
		PressKeyDown: function(key){
			switch (key) {
				case 'Escape':
				case 'LGBack':
					if(this._curCat){
						this.showCatList();
						return true;
					}
					
				break;
			}
		}
	});
})()