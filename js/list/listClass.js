(function(){
	Keeper.listClass = RootClass.New({
		init: function(){
			return this;
		},
		/**
		 * {Object} all categories {<catname>:<num_in_cat>,...}
		 */
		_categories: null,
		/**
		 * {Array} all [{<dia_data>},...]
		 */
		_db: null,
		/**
		 * {Object} by dia id  {<id>:{<dia_data>},...}
		 */
		_dbByID: null,
		load: function(){
			var that = this;
			console.log('load');
			return Keeper.callAjax(Keeper.getUrl()+Keeper.C.list)
				.then(function(base){
					console.log('base',base);
					var $base = $(base);
					var $entries = $base.find('data > post');
					var entries = [];
					$entries.each(function(i,e){
						var entry = {};
						$(e).children().each(function(i,e){
							entry[e.nodeName] = e.nodeName == 'img' ? (Keeper.getUrl()+Keeper.C.data + encodeURIComponent(e.textContent) ) : e.textContent;
						})
						entries.push(entry);
					})
					that._db = entries;
					that._categories = {};
					that._dbByID = {};
					$.each(that._db, function(i, e){
						that._dbByID[e.id] = e;
						var cat = e.cat;
						if(!cat){
							console.warn('no category', e);
							return;
						}
						that._categories[cat] = !that._categories[cat] ? 1 : that._categories[cat] + 1;
					})
					console.log('entries',entries);
					console.log('that._categories ',that._categories );
				})
				
		},
		loadDia: function(id){
			return new Promise(function(resolve, reject){
				$.ajax({
					dataType: "xml",
					url: Keeper.getUrl()+Keeper.C.images+id,
					type: 'GET',
					success: function(base){
							console.log('images',base);
							window.TMP = base;
							var $base = $(base);
							var $entries = $base.find('data > imgs > *');
//							var entries = [];
							var images = [];
							var mp3s = [];
							$entries.each(function(i,e){
								var entry = {};
								if(e.nodeName == 'img'){
									images.push(e.textContent);
								}else if(e.nodeName == 'mp3'){
									mp3s.push(e.textContent);
								}
							});
							var frames = [];
							for (var i = 0; i < images.length; i++){
								frames.push({
									img: Keeper.getUrl()+Keeper.C.data + encodeURIComponent(images[i]),
									mp3: Keeper.getUrl()+Keeper.C.data + encodeURIComponent(mp3s[i]),
								})
							}
							console.log('frames',frames);
//							console.log('mp3s',mp3s);
							resolve(frames);
						},
					error: function(err){
						reject(err);
					}
				});
			})
		},
		/**
		 * @return array categories {<catname>:<num>,..}
		 */
		getCategories: function(){
			return this._categories;
		},
		getData: function(){
			return this._db;
		},
		/**
		 * get dia data by id
		 * @param {Number} id
		 */
		getById: function(id){
			return this._dbByID[id];
		},
	})
})()
/**
 * [{
 * cat: "Сказки"
	id: "5"
	img: "https://diafilmy.su/uploads/posts/2020-07/1594731125_01.jpg"
	newsdate: "2020-07-14 15:52:46"
	studio: "Диафильм"
	title: "Горшок каши"
	url: "https://diafilmy.su/5-gorshok-kashi.html"
	year: "1968"
 * }]
 */
