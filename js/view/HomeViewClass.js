(function(){
	Keeper.HomeViewClass = Keeper.PaneViewClass.New({
//		init: function(mainview){
//			return this.__super('init',arguments);
//		},
		showcase: null,
		data: null,
		build: function(){
			this._$body.addClass('home_view');
			this.$recent = $('<div class="recent">');
			this.$random = $('<div class="showcase">');
			this._$body.append(this.$recent);
			this._$body.append(this.$random);

			this.showcase = Keeper.ShowcaseViewClass.New().init(this.$random, this.mainview.getControl());
			this.recentV = Keeper.RecentViewClass.New().init(this.$recent, this.mainview.getControl());
		},
		makeRandomData: function(){
			/* Randomize array in-place using Durstenfeld shuffle algorithm */
			function shuffleArray(array) {
				for (var i = array.length - 1; i > 0; i--) {
					var j = Math.floor(Math.random() * (i + 1));
					var temp = array[i];
					array[i] = array[j];
					array[j] = temp;
				}
			}
			var db = Keeper.getDB();
			var data = db.getData().slice();
			shuffleArray(data);
			this.data = data;
		},
		open: function(){
			this.__super('open',arguments);
			if(!this.data){
				this.makeRandomData();
			}
			this.recentV.renderShort();
			this.buildList();
		},
		buildList: function(){
			
			this.showcase.render(this.data);
		}
		
	});
})()