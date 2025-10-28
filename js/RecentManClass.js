(function(){
	
	Keeper.RecentManClass = RootClass.New({
		/**
		 * {Array} [{i:<dia_id>,p:<page_num>},...] last is more recent
		 */
		rdata: null,
		list: null,
		init: function(list){
			var that = this;
			this.list = list;
			var recents = localStorage.getItem('recent');
			if(!recents){
				this.rdata = [];
			}else{
				//pull rdata from ls
				this.rdata = JSON.parse(recents);
			}
			return this;
		},
		_save: function(id, page){
			var that = this;
			setTimeout(function(){
				try{
					localStorage.setItem('recent', JSON.stringify(that.rdata) );
				}catch(e){
					console.error('cant save recent', e);					
				}
			});
		},
		push: function(id, page){
			//remove same id entry
			for( var i = this.rdata.length-1; i >= 0; i--){
				if(this.rdata[i].i == id){
					this.rdata.splice(i, 1);
					break;
				}
			}
			this.rdata.push({i:id, p:page})
			this._save();
		},
		/**
		 * get all recents
		 * @return {Array} [{dia:<dia_data>, page:<last_page>},...] first is more recent
		 */
		getAllReverse: function(){
			var recdia = [];
			for( var i = this.rdata.length-1; i >= 0; i--){
				var rec = this.rdata[i];
				var diaData = this.list.getById(rec.i)
				recdia.push({ dia: diaData, page: rec.p })
			}
			
			return recdia;
		},
	});
})()