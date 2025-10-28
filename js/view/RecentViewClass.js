(function(){
	Keeper.RecentViewClass = RootClass.New({
//		$holder: null,
		control: null,
		init: function($holder, control){
//			this.$holder = $holder;
			this.control = control;
			this.$holder = $holder;
			this.$showcase = $('<div class="showcase">');
			$holder.append($('<div class="sc-header"/>').text(Keeper.getLang()._('Recently viewed')));
			$holder.append(this.$showcase);
			return this;
		},
		renderShort: function(){
			
			var showcase = Keeper.ShowcaseViewClass.New().init(this.$showcase, this.control);
			var recent = Keeper.getRecentMan();
			var rdia = recent.getAllReverse()
			if(!rdia){
				return;
			}
			
			var rlast = rdia.slice(0, showcase.inrow);
			if(!rlast.length){
				this.$holder.hide();
				return;
			}else{
				this.$holder.show();
			}
			var last = $.map( rlast, function( e, i ) {
				  return e.dia;
				});
			showcase.render(last);
		},
	});
})()