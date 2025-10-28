(function(){
	Keeper.SearchViewClass = Keeper.PaneViewClass.New({
//		init: function(mainview){
//			return this.__super('init',arguments);
//		},
		showcase: null,
		data: null,
		build: function(){
			this._$body.addClass('search_view');

			this.$inp = $('<input type="text" class="search_input x-sel">');
			this.$showcase = $('<div class="showcase">');
			this._$body.append( $('<div class="search_wrapper x-holder">').append(this.$inp));
			this._$body.append(this.$showcase);
			
			this.searcher = Keeper.SearcherClass.New().init(this.mainview);
			this.showcase = Keeper.ShowcaseViewClass.New().init(this.$showcase, this.mainview.getControl());
			
			var that = this;
//			this.$inp.on('keyup', function(e){
//				var srch = this.value;
//				that.searchFor(srch);
//				e.preventDefault();
//			})
			
			this.$inp.on('focus', function(e){
//				console.log('inp focus')
				startWatch();
			})
			this.$inp.on('blur', function(e){
//				console.log('inp blur')
				stopWatch();
			})
			
			//watcher
			var lastVal='';
			var watchIntId;
			var startWatch = function(){
				watchIntId = setInterval(function(){
					var srch = that.$inp.val();
					if(lastVal != srch){
						lastVal = srch;
						that.searchFor(srch);
					}
				}, 200);
			}
			var stopWatch = function(){
				clearInterval(watchIntId)
			}
		},
		searchFor: function(str){
			var found = this.searcher.search({title: {val: str, type:"like"}});
			this.showcase.render(found);
		},
//		open: function(){
//			this.__super('open',arguments);
//		},
		
	});
})()