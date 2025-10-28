(function(){
	
	window.Keeper = RootClass.New({
		C : {
//			site: 'http://go.videomost.com/sipml5/dia',
//			site: 'http://buga.uk.to/dia.php',
			hosts: window.Config.hosts,
			list: '/index.php',
			images: '/index.php?id=',
			data: '/index.php?data=',
//				site: 'https://diafilmy.su',
//				list: '/dia-list-lgtvgz-17011.php',
//				images: '/dia-lgtv-17011.php?id='
		},
		hostIndex: 0,
		list: null,
		recent: null,
		control: null,
		lang: null,
		
		init: function(){
			var that = this;
			this.control = Keeper.ControlManClass.New().init();
			this.list = Keeper.listClass.New().init();
			this.recent = Keeper.RecentManClass.New().init(this.list);
			this.lang = Keeper.LangClass.New().init(this.list);

			//on doc ready build ui
			$(function(){
				var loadMain = function(){
					return that.list.load()
					.then(function(){
						that.navView.onLoaded();
					})
					['catch'](function(){
						if(that.C.hosts[++that.hostIndex]){
							//try next host
							return loadMain();
						}
						that.navView.showError(Keeper.getLang()._('Connection problem'));
					})
				};
				loadMain();
				
				
				that.navView = Keeper.NavViewClass.New().init(that, that.control);
			})
			
			return this;
		},

		getUrl: function(){
//			'http://<host>/dia.php'
			return 'http://'+this.C.hosts[this.hostIndex]+'/dia.php';
		},
		getDB: function(){
			return this.list;
		},
		getRecentMan: function(){
			return this.recent;
		},
		getLang: function(){
			return this.lang;
		},
		callAjax: function (url, opts){
			return new Promise(function(resolve, reject){
//				if(url[0] === '.'){
//					url = window.location.pathname + '/' + url;
//				}else{
//					url = service_url + url;
//				}
				opts = opts || {};
				var request = {
					dataType: "xml",
					url: url,
					type: 'GET',
					data: null,
					success: function(data){
						if(!data){
							reject('No data');
							return;
						}
						resolve(data);
					},
					error: function(){
						reject('Connection problem');
					}
				};
				$.extend(request, opts)
				$.ajax(request);
			});
		}
	});
})()