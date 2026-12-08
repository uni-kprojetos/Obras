(()=>{var t=window.__app.T,St=t.ACESFilmicToneMapping,Te=t.AddEquation,Lo=t.AddOperation,Uo=t.AdditiveAnimationBlendMode,Tt=t.AdditiveBlending,Ct=t.AgXToneMapping,No=t.AlphaFormat,Io=t.AlwaysCompare,zo=t.AlwaysDepth,Oo=t.AlwaysStencilFunc,Vo=t.AmbientLight,Ho=t.AnimationAction,ko=t.AnimationClip,Wo=t.AnimationLoader,qo=t.AnimationMixer,jo=t.AnimationObjectGroup,Xo=t.AnimationUtils,Ko=t.ArcCurve,Qo=t.ArrayCamera,Zo=t.ArrowHelper,Yo=t.AttachedBindMode,$o=t.Audio,Jo=t.AudioAnalyser,er=t.AudioContext,tr=t.AudioListener,or=t.AudioLoader,rr=t.AxesHelper,yt=t.BackSide,ir=t.BasicDepthPacking,ar=t.BasicShadowMap,nr=t.BatchedMesh,sr=t.Bone,lr=t.BooleanKeyframeTrack,cr=t.Box2,ur=t.Box3,pr=t.Box3Helper,fr=t.BoxGeometry,hr=t.BoxHelper,Ce=t.BufferAttribute,ie=t.BufferGeometry,dr=t.BufferGeometryLoader,mr=t.ByteType,gr=t.Cache,xr=t.Camera,vr=t.CameraHelper,bt=t.CanvasTexture,Mr=t.CapsuleGeometry,Sr=t.CatmullRomCurve3,At=t.CineonToneMapping,_t=t.CircleGeometry,Tr=t.ClampToEdgeWrapping,Et=t.Clock,N=t.Color,Cr=t.ColorKeyframeTrack,Rt=t.ColorManagement,yr=t.CompressedArrayTexture,br=t.CompressedCubeTexture,Ar=t.CompressedTexture,_r=t.CompressedTextureLoader,Ge=t.ConeGeometry,Er=t.ConstantAlphaFactor,Rr=t.ConstantColorFactor,Pr=t.Controls,wr=t.CubeCamera,Dr=t.CubeReflectionMapping,Br=t.CubeRefractionMapping,Fr=t.CubeTexture,Gr=t.CubeTextureLoader,Lr=t.CubeUVReflectionMapping,Ur=t.CubicBezierCurve,Nr=t.CubicBezierCurve3,Ir=t.CubicInterpolant,zr=t.CullFaceBack,Or=t.CullFaceFront,Vr=t.CullFaceFrontBack,Hr=t.CullFaceNone,kr=t.Curve,Wr=t.CurvePath,Pt=t.CustomBlending,qr=t.CustomToneMapping,wt=t.CylinderGeometry,jr=t.Cylindrical,Xr=t.Data3DTexture,Kr=t.DataArrayTexture,Le=t.DataTexture,Qr=t.DataTextureLoader,Zr=t.DataUtils,Yr=t.DecrementStencilOp,$r=t.DecrementWrapStencilOp,Jr=t.DefaultLoadingManager,ei=t.DepthFormat,Dt=t.DepthStencilFormat,Bt=t.DepthTexture,ti=t.DetachedBindMode,oi=t.DirectionalLight,ri=t.DirectionalLightHelper,ii=t.DiscreteInterpolant,ai=t.DodecahedronGeometry,lt=t.DoubleSide,ct=t.DstAlphaFactor,ut=t.DstColorFactor,ni=t.DynamicCopyUsage,si=t.DynamicDrawUsage,li=t.DynamicReadUsage,ci=t.EdgesGeometry,ui=t.EllipseCurve,pi=t.EqualCompare,fi=t.EqualDepth,hi=t.EqualStencilFunc,di=t.EquirectangularReflectionMapping,mi=t.EquirectangularRefractionMapping,gi=t.Euler,xi=t.EventDispatcher,vi=t.ExtrudeGeometry,Mi=t.FileLoader,Si=t.Float16BufferAttribute,$=t.Float32BufferAttribute,Ti=t.FloatType,Ci=t.Fog,yi=t.FogExp2,bi=t.FramebufferTexture,Ai=t.FrontSide,_i=t.Frustum,Ei=t.GLBufferAttribute,Ri=t.GLSL1,Pi=t.GLSL3,wi=t.GreaterCompare,Di=t.GreaterDepth,Bi=t.GreaterEqualCompare,Fi=t.GreaterEqualDepth,Gi=t.GreaterEqualStencilFunc,Li=t.GreaterStencilFunc,Ui=t.GridHelper,Ni=t.Group,z=t.HalfFloatType,Ii=t.HemisphereLight,zi=t.HemisphereLightHelper,ye=t.IcosahedronGeometry,Oi=t.ImageBitmapLoader,Vi=t.ImageLoader,Hi=t.ImageUtils,ki=t.IncrementStencilOp,Wi=t.IncrementWrapStencilOp,uo=t.InstancedBufferAttribute,qi=t.InstancedBufferGeometry,ji=t.InstancedInterleavedBuffer,Xi=t.InstancedMesh,Ki=t.Int16BufferAttribute,Qi=t.Int32BufferAttribute,Zi=t.Int8BufferAttribute,Yi=t.IntType,po=t.InterleavedBuffer,fo=t.InterleavedBufferAttribute,$i=t.Interpolant,Ji=t.InterpolateDiscrete,ea=t.InterpolateLinear,ta=t.InterpolateSmooth,oa=t.InvertStencilOp,ra=t.KeepStencilOp,ia=t.KeyframeTrack,aa=t.LOD,na=t.LatheGeometry,sa=t.Layers,la=t.LessCompare,ca=t.LessDepth,ua=t.LessEqualCompare,pa=t.LessEqualDepth,fa=t.LessEqualStencilFunc,ha=t.LessStencilFunc,da=t.Light,ma=t.LightProbe,ga=t.Line,xa=t.Line3,va=t.LineBasicMaterial,Ma=t.LineCurve,Sa=t.LineCurve3,Ta=t.LineDashedMaterial,Ca=t.LineLoop,ya=t.LineSegments,ba=t.LinearFilter,Aa=t.LinearInterpolant,_a=t.LinearMipMapLinearFilter,Ea=t.LinearMipMapNearestFilter,Ra=t.LinearMipmapLinearFilter,Pa=t.LinearMipmapNearestFilter,wa=t.LinearSRGBColorSpace,Ft=t.LinearToneMapping,Da=t.LinearTransfer,Ba=t.Loader,Fa=t.LoaderUtils,Ga=t.LoadingManager,La=t.LoopOnce,Ua=t.LoopPingPong,Na=t.LoopRepeat,Ia=t.LuminanceAlphaFormat,za=t.LuminanceFormat,Oa=t.MOUSE,Va=t.Material,Ha=t.MaterialLoader,Gt=t.MathUtils,ka=t.Matrix2,Wa=t.Matrix3,ae=t.Matrix4,qa=t.MaxEquation,ne=t.Mesh,Ue=t.MeshBasicMaterial,Lt=t.MeshDepthMaterial,ja=t.MeshDistanceMaterial,Xa=t.MeshLambertMaterial,Ka=t.MeshMatcapMaterial,Ut=t.MeshNormalMaterial,Qa=t.MeshPhongMaterial,Za=t.MeshPhysicalMaterial,Nt=t.MeshStandardMaterial,Ya=t.MeshToonMaterial,$a=t.MinEquation,Ja=t.MirroredRepeatWrapping,en=t.MixOperation,tn=t.MultiplyBlending,on=t.MultiplyOperation,pt=t.NearestFilter,rn=t.NearestMipMapLinearFilter,an=t.NearestMipMapNearestFilter,nn=t.NearestMipmapLinearFilter,sn=t.NearestMipmapNearestFilter,Ne=t.NeutralToneMapping,ln=t.NeverCompare,cn=t.NeverDepth,un=t.NeverStencilFunc,O=t.NoBlending,pn=t.NoColorSpace,fn=t.NoToneMapping,hn=t.NormalAnimationBlendMode,dn=t.NormalBlending,mn=t.NotEqualCompare,gn=t.NotEqualDepth,xn=t.NotEqualStencilFunc,vn=t.NumberKeyframeTrack,Mn=t.Object3D,Sn=t.ObjectLoader,Tn=t.ObjectSpaceNormalMap,Cn=t.OctahedronGeometry,yn=t.OneFactor,bn=t.OneMinusConstantAlphaFactor,An=t.OneMinusConstantColorFactor,_n=t.OneMinusDstAlphaFactor,En=t.OneMinusDstColorFactor,Rn=t.OneMinusSrcAlphaFactor,Pn=t.OneMinusSrcColorFactor,It=t.OrthographicCamera,wn=t.PCFShadowMap,zt=t.PCFSoftShadowMap,Ot=t.PMREMGenerator,Dn=t.Path,Bn=t.PerspectiveCamera,Fn=t.Plane,Gn=t.PlaneGeometry,Ln=t.PlaneHelper,Un=t.PointLight,Nn=t.PointLightHelper,In=t.Points,zn=t.PointsMaterial,On=t.PolarGridHelper,Vn=t.PolyhedronGeometry,Hn=t.PositionalAudio,kn=t.PropertyBinding,Wn=t.PropertyMixer,qn=t.QuadraticBezierCurve,jn=t.QuadraticBezierCurve3,Xn=t.Quaternion,Kn=t.QuaternionKeyframeTrack,Qn=t.QuaternionLinearInterpolant,Zn=t.RED_GREEN_RGTC2_Format,Yn=t.RED_RGTC1_Format,$n=t.REVISION,Vt=t.RGBADepthPacking,Ht=t.RGBAFormat,Jn=t.RGBAIntegerFormat,es=t.RGBA_ASTC_10x10_Format,ts=t.RGBA_ASTC_10x5_Format,os=t.RGBA_ASTC_10x6_Format,rs=t.RGBA_ASTC_10x8_Format,is=t.RGBA_ASTC_12x10_Format,as=t.RGBA_ASTC_12x12_Format,ns=t.RGBA_ASTC_4x4_Format,ss=t.RGBA_ASTC_5x4_Format,ls=t.RGBA_ASTC_5x5_Format,cs=t.RGBA_ASTC_6x5_Format,us=t.RGBA_ASTC_6x6_Format,ps=t.RGBA_ASTC_8x5_Format,fs=t.RGBA_ASTC_8x6_Format,hs=t.RGBA_ASTC_8x8_Format,ds=t.RGBA_BPTC_Format,ms=t.RGBA_ETC2_EAC_Format,gs=t.RGBA_PVRTC_2BPPV1_Format,xs=t.RGBA_PVRTC_4BPPV1_Format,vs=t.RGBA_S3TC_DXT1_Format,Ms=t.RGBA_S3TC_DXT3_Format,Ss=t.RGBA_S3TC_DXT5_Format,Ts=t.RGBDepthPacking,Cs=t.RGBFormat,ys=t.RGBIntegerFormat,bs=t.RGB_BPTC_SIGNED_Format,As=t.RGB_BPTC_UNSIGNED_Format,_s=t.RGB_ETC1_Format,Es=t.RGB_ETC2_Format,Rs=t.RGB_PVRTC_2BPPV1_Format,Ps=t.RGB_PVRTC_4BPPV1_Format,ws=t.RGB_S3TC_DXT1_Format,Ds=t.RGDepthPacking,Bs=t.RGFormat,Fs=t.RGIntegerFormat,kt=t.RawShaderMaterial,Gs=t.Ray,Ls=t.Raycaster,Us=t.RectAreaLight,Ns=t.RedFormat,Is=t.RedIntegerFormat,Wt=t.ReinhardToneMapping,zs=t.RenderTarget,se=t.RepeatWrapping,Os=t.ReplaceStencilOp,Vs=t.ReverseSubtractEquation,Hs=t.RingGeometry,ks=t.SIGNED_RED_GREEN_RGTC2_Format,Ws=t.SIGNED_RED_RGTC1_Format,qt=t.SRGBColorSpace,jt=t.SRGBTransfer,Xt=t.Scene,qs=t.ShaderChunk,js=t.ShaderLib,L=t.ShaderMaterial,Xs=t.ShadowMaterial,Ks=t.Shape,Qs=t.ShapeGeometry,Zs=t.ShapePath,Ys=t.ShapeUtils,$s=t.ShortType,Js=t.Skeleton,el=t.SkeletonHelper,tl=t.SkinnedMesh,ol=t.Source,rl=t.Sphere,ft=t.SphereGeometry,il=t.Spherical,al=t.SphericalHarmonics3,nl=t.SplineCurve,sl=t.SpotLight,ll=t.SpotLightHelper,cl=t.Sprite,ul=t.SpriteMaterial,pl=t.SrcAlphaFactor,fl=t.SrcAlphaSaturateFactor,hl=t.SrcColorFactor,dl=t.StaticCopyUsage,ml=t.StaticDrawUsage,gl=t.StaticReadUsage,xl=t.StereoCamera,vl=t.StreamCopyUsage,Ml=t.StreamDrawUsage,Sl=t.StreamReadUsage,Tl=t.StringKeyframeTrack,Cl=t.SubtractEquation,yl=t.SubtractiveBlending,bl=t.TOUCH,Al=t.TangentSpaceNormalMap,_l=t.TetrahedronGeometry,El=t.Texture,Rl=t.TextureLoader,Pl=t.TextureUtils,wl=t.TorusGeometry,Dl=t.TorusKnotGeometry,Bl=t.Triangle,ho=t.TriangleFanDrawMode,mo=t.TriangleStripDrawMode,go=t.TrianglesDrawMode,Fl=t.TubeGeometry,Gl=t.UVMapping,Ll=t.Uint16BufferAttribute,Ul=t.Uint32BufferAttribute,Nl=t.Uint8BufferAttribute,Il=t.Uint8ClampedBufferAttribute,zl=t.Uniform,Ol=t.UniformsGroup,Vl=t.UniformsLib,I=t.UniformsUtils,Kt=t.UnsignedByteType,Qt=t.UnsignedInt248Type,Hl=t.UnsignedInt5999Type,kl=t.UnsignedIntType,Wl=t.UnsignedShort4444Type,ql=t.UnsignedShort5551Type,jl=t.UnsignedShortType,Xl=t.VSMShadowMap,D=t.Vector2,B=t.Vector3,Kl=t.Vector4,Ql=t.VectorKeyframeTrack,Zl=t.VideoTexture,Yl=t.WebGL3DRenderTarget,$l=t.WebGLArrayRenderTarget,Jl=t.WebGLCoordinateSystem,ec=t.WebGLCubeRenderTarget,tc=t.WebGLMultipleRenderTargets,V=t.WebGLRenderTarget,oc=t.WebGLRenderer,rc=t.WebGLUtils,ic=t.WebGPUCoordinateSystem,ac=t.WireframeGeometry,nc=t.WrapAroundEnding,sc=t.ZeroCurvatureEnding,be=t.ZeroFactor,lc=t.ZeroSlopeEnding,cc=t.ZeroStencilOp,uc=t.createCanvasElement;var J={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var U=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vo=new It(-1,1,1,-1,0,1),ht=class extends ie{constructor(){super(),this.setAttribute("position",new $([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $([0,2,0,0,2,0],2))}},Mo=new ht,k=class{constructor(e){this._mesh=new ne(Mo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var le=class extends U{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof L?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=I.clone(e.uniforms),this.material=new L({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new k(this.material)}render(e,o,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ae=class extends U{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Ie=class extends U{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ze=class{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){let r=e.getSize(new D);this._width=r.width,this._height=r.height,o=new V(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:z}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new le(J),this.copyPass.material.blending=O,this.clock=new Et}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let o=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let s=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Ae!==void 0&&(n instanceof Ae?r=!0:n instanceof Ie&&(r=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){let o=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oe=class extends U{constructor(e,o,r=null,i=null,a=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(e,o,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var _e={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ae},cameraProjectionMatrixInverse:{value:new ae},cameraWorldMatrix:{value:new ae},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ee={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ve={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Zt(l=5){let e=Math.floor(l)%2===0?Math.floor(l)+1:Math.floor(l),o=So(e),r=o.length,i=new Uint8Array(r*4);for(let n=0;n<r;++n){let s=o[n],c=2*Math.PI*s/r,u=new B(Math.cos(c),Math.sin(c),0).normalize();i[n*4]=(u.x*.5+.5)*255,i[n*4+1]=(u.y*.5+.5)*255,i[n*4+2]=127,i[n*4+3]=255}let a=new Le(i,e,e);return a.wrapS=se,a.wrapT=se,a.needsUpdate=!0,a}function So(l){let e=Math.floor(l)%2===0?Math.floor(l)+1:Math.floor(l),o=e*e,r=Array(o).fill(0),i=Math.floor(e/2),a=e-1;for(let n=1;n<=o;){if(i===-1&&a===e?(a=e-2,i=0):(a===e&&(a=0),i<0&&(i=e-1)),r[i*e+a]!==0){a-=2,i++;continue}else r[i*e+a]=n++;a++,i--}return r}var Re={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:dt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraProjectionMatrixInverse:{value:new ae},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function dt(l,e,o){let r=To(l,e,o),i="vec3[SAMPLES](";for(let a=0;a<l;a++){let n=r[a];i+=`vec3(${n.x}, ${n.y}, ${n.z})${a<l-1?",":")"}`}return i}function To(l,e,o){let r=[];for(let i=0;i<l;i++){let a=2*Math.PI*e*i/l,n=Math.pow(i/(l-1),o);r.push(new B(Math.cos(a),Math.sin(a),n))}return r}var He=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(e.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,o,r){return e[0]*o+e[1]*r}dot3(e,o,r,i){return e[0]*o+e[1]*r+e[2]*i}dot4(e,o,r,i,a){return e[0]*o+e[1]*r+e[2]*i+e[3]*a}noise(e,o){let r,i,a,n=.5*(Math.sqrt(3)-1),s=(e+o)*n,c=Math.floor(e+s),u=Math.floor(o+s),p=(3-Math.sqrt(3))/6,f=(c+u)*p,d=c-f,h=u-f,m=e-d,M=o-h,S,y;m>M?(S=1,y=0):(S=0,y=1);let C=m-S+p,v=M-y+p,b=m-1+2*p,R=M-1+2*p,P=c&255,g=u&255,x=this.perm[P+this.perm[g]]%12,T=this.perm[P+S+this.perm[g+y]]%12,_=this.perm[P+1+this.perm[g+1]]%12,E=.5-m*m-M*M;E<0?r=0:(E*=E,r=E*E*this.dot(this.grad3[x],m,M));let A=.5-C*C-v*v;A<0?i=0:(A*=A,i=A*A*this.dot(this.grad3[T],C,v));let F=.5-b*b-R*R;return F<0?a=0:(F*=F,a=F*F*this.dot(this.grad3[_],b,R)),70*(r+i+a)}noise3d(e,o,r){let i,a,n,s,u=(e+o+r)*.3333333333333333,p=Math.floor(e+u),f=Math.floor(o+u),d=Math.floor(r+u),h=1/6,m=(p+f+d)*h,M=p-m,S=f-m,y=d-m,C=e-M,v=o-S,b=r-y,R,P,g,x,T,_;C>=v?v>=b?(R=1,P=0,g=0,x=1,T=1,_=0):C>=b?(R=1,P=0,g=0,x=1,T=0,_=1):(R=0,P=0,g=1,x=1,T=0,_=1):v<b?(R=0,P=0,g=1,x=0,T=1,_=1):C<b?(R=0,P=1,g=0,x=0,T=1,_=1):(R=0,P=1,g=0,x=1,T=1,_=0);let E=C-R+h,A=v-P+h,F=b-g+h,H=C-x+2*h,G=v-T+2*h,q=b-_+2*h,j=C-1+3*h,X=v-1+3*h,w=b-1+3*h,ee=p&255,te=f&255,oe=d&255,we=this.perm[ee+this.perm[te+this.perm[oe]]]%12,De=this.perm[ee+R+this.perm[te+P+this.perm[oe+g]]]%12,Be=this.perm[ee+x+this.perm[te+T+this.perm[oe+_]]]%12,Fe=this.perm[ee+1+this.perm[te+1+this.perm[oe+1]]]%12,K=.6-C*C-v*v-b*b;K<0?i=0:(K*=K,i=K*K*this.dot3(this.grad3[we],C,v,b));let Q=.6-E*E-A*A-F*F;Q<0?a=0:(Q*=Q,a=Q*Q*this.dot3(this.grad3[De],E,A,F));let Z=.6-H*H-G*G-q*q;Z<0?n=0:(Z*=Z,n=Z*Z*this.dot3(this.grad3[Be],H,G,q));let Y=.6-j*j-X*X-w*w;return Y<0?s=0:(Y*=Y,s=Y*Y*this.dot3(this.grad3[Fe],j,X,w)),32*(i+a+n+s)}noise4d(e,o,r,i){let a=this.grad4,n=this.simplex,s=this.perm,c=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20,p,f,d,h,m,M=(e+o+r+i)*c,S=Math.floor(e+M),y=Math.floor(o+M),C=Math.floor(r+M),v=Math.floor(i+M),b=(S+y+C+v)*u,R=S-b,P=y-b,g=C-b,x=v-b,T=e-R,_=o-P,E=r-g,A=i-x,F=T>_?32:0,H=T>E?16:0,G=_>E?8:0,q=T>A?4:0,j=_>A?2:0,X=E>A?1:0,w=F+H+G+q+j+X,ee=n[w][0]>=3?1:0,te=n[w][1]>=3?1:0,oe=n[w][2]>=3?1:0,we=n[w][3]>=3?1:0,De=n[w][0]>=2?1:0,Be=n[w][1]>=2?1:0,Fe=n[w][2]>=2?1:0,K=n[w][3]>=2?1:0,Q=n[w][0]>=1?1:0,Z=n[w][1]>=1?1:0,Y=n[w][2]>=1?1:0,Mt=n[w][3]>=1?1:0,je=T-ee+u,Xe=_-te+u,Ke=E-oe+u,Qe=A-we+u,Ze=T-De+2*u,Ye=_-Be+2*u,$e=E-Fe+2*u,Je=A-K+2*u,et=T-Q+3*u,tt=_-Z+3*u,ot=E-Y+3*u,rt=A-Mt+3*u,it=T-1+4*u,at=_-1+4*u,nt=E-1+4*u,st=A-1+4*u,fe=S&255,he=y&255,de=C&255,me=v&255,ao=s[fe+s[he+s[de+s[me]]]]%32,no=s[fe+ee+s[he+te+s[de+oe+s[me+we]]]]%32,so=s[fe+De+s[he+Be+s[de+Fe+s[me+K]]]]%32,lo=s[fe+Q+s[he+Z+s[de+Y+s[me+Mt]]]]%32,co=s[fe+1+s[he+1+s[de+1+s[me+1]]]]%32,ge=.6-T*T-_*_-E*E-A*A;ge<0?p=0:(ge*=ge,p=ge*ge*this.dot4(a[ao],T,_,E,A));let xe=.6-je*je-Xe*Xe-Ke*Ke-Qe*Qe;xe<0?f=0:(xe*=xe,f=xe*xe*this.dot4(a[no],je,Xe,Ke,Qe));let ve=.6-Ze*Ze-Ye*Ye-$e*$e-Je*Je;ve<0?d=0:(ve*=ve,d=ve*ve*this.dot4(a[so],Ze,Ye,$e,Je));let Me=.6-et*et-tt*tt-ot*ot-rt*rt;Me<0?h=0:(Me*=Me,h=Me*Me*this.dot4(a[lo],et,tt,ot,rt));let Se=.6-it*it-at*at-nt*nt-st*st;return Se<0?m=0:(Se*=Se,m=Se*Se*this.dot4(a[co],it,at,nt,st)),27*(p+f+d+h+m)}};var Pe=class l extends U{constructor(e,o,r,i,a,n,s){super(),this.width=r!==void 0?r:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=o,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Zt(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new V(this.width,this.height,{type:z}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new L({defines:Object.assign({},_e.defines),uniforms:I.clone(_e.uniforms),vertexShader:_e.vertexShader,fragmentShader:_e.fragmentShader,blending:O,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ut,this.normalMaterial.blending=O,this.pdMaterial=new L({defines:Object.assign({},Re.defines),uniforms:I.clone(Re.uniforms),vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new L({defines:Object.assign({},Ee.defines),uniforms:I.clone(Ee.uniforms),vertexShader:Ee.vertexShader,fragmentShader:Ee.fragmentShader,blending:O}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new L({uniforms:I.clone(J.uniforms),vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ut,blendDst:be,blendEquation:Te,blendSrcAlpha:ct,blendDstAlpha:be,blendEquationAlpha:Te}),this.blendMaterial=new L({uniforms:I.clone(Ve.uniforms),vertexShader:Ve.vertexShader,fragmentShader:Ve.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pt,blendSrc:ut,blendDst:be,blendEquation:Te,blendSrcAlpha:ct,blendDstAlpha:be,blendEquationAlpha:Te}),this.fsQuad=new k(null),this.originalClearColor=new N,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),n!==void 0&&this.updateGtaoMaterial(n),s!==void 0&&this.updatePdMaterial(s)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,o){e!==void 0?(this.depthTexture=e,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Bt,this.depthTexture.format=Dt,this.depthTexture.type=Qt,this.normalRenderTarget=new V(this.width,this.height,{minFilter:pt,magFilter:pt,type:z,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let r=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=r,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=r,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let o=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,o=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,o=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=dt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,o,r){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case l.OUTPUT.Off:break;case l.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case l.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=O,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,o,r,i,a){e.getClearColor(this.originalClearColor);let n=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(r),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.fsQuad.material=o,this.fsQuad.render(e),e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}renderOverride(e,o,r,i,a){e.getClearColor(this.originalClearColor);let n=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(r),e.autoClear=!1,i=o.clearColor||i,a=o.clearAlpha||a,i!=null&&(e.setClearColor(i),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=o,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}setSize(e,o){this.width=e,this.height=o,this.gtaoRenderTarget.setSize(e,o),this.normalRenderTarget.setSize(e,o),this.pdRenderTarget.setSize(e,o),this.gtaoMaterial.uniforms.resolution.value.set(e,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,o=this._visibilityCache;e.traverse(function(r){o.set(r,r.visible),(r.isPoints||r.isLine)&&(r.visible=!1)})}restoreVisibility(){let e=this.scene,o=this._visibilityCache;e.traverse(function(r){let i=o.get(r);r.visible=i}),o.clear()}generateNoise(e=64){let o=new He,r=e*e*4,i=new Uint8Array(r);for(let n=0;n<e;n++)for(let s=0;s<e;s++){let c=n,u=s;i[(n*e+s)*4]=(o.noise(c,u)*.5+.5)*255,i[(n*e+s)*4+1]=(o.noise(c+e,u)*.5+.5)*255,i[(n*e+s)*4+2]=(o.noise(c,u+e)*.5+.5)*255,i[(n*e+s)*4+3]=(o.noise(c+e,u+e)*.5+.5)*255}let a=new Le(i,e,e,Ht,Kt);return a.wrapS=se,a.wrapT=se,a.needsUpdate=!0,a}};Pe.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Yt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ke=class extends U{constructor(){super();let e=Yt;this.uniforms=I.clone(e.uniforms),this.material=new kt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new k(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ft?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===At?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===St?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ct?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ne&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function We(l,e=!1){let o=l[0].index!==null,r=new Set(Object.keys(l[0].attributes)),i=new Set(Object.keys(l[0].morphAttributes)),a={},n={},s=l[0].morphTargetsRelative,c=new ie,u=0;for(let p=0;p<l.length;++p){let f=l[p],d=0;if(o!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.attributes[h]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;n[h]===void 0&&(n[h]=[]),n[h].push(f.morphAttributes[h])}if(e){let h;if(o)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,h,p),u+=h}}if(o){let p=0,f=[];for(let d=0;d<l.length;++d){let h=l[d].index;for(let m=0;m<h.count;++m)f.push(h.getX(m)+p);p+=l[d].attributes.position.count}c.setIndex(f)}for(let p in a){let f=$t(a[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,f)}for(let p in n){let f=n[p][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let d=0;d<f;++d){let h=[];for(let M=0;M<n[p].length;++M)h.push(n[p][M][d]);let m=$t(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(m)}}return c}function $t(l){let e,o,r,i=-1,a=0;for(let u=0;u<l.length;++u){let p=l[u];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=p.itemSize),o!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=p.normalized),r!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=p.gpuType),i!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*o}let n=new e(a),s=new Ce(n,o,r),c=0;for(let u=0;u<l.length;++u){let p=l[u];if(p.isInterleavedBufferAttribute){let f=c/o;for(let d=0,h=p.count;d<h;d++)for(let m=0;m<o;m++){let M=p.getComponent(d,m);s.setComponent(d+f,m,M)}}else n.set(p.array,c);c+=p.count*o}return i!==void 0&&(s.gpuType=i),s}var Jt={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ce=class l extends U{constructor(e,o,r,i){super(),this.strength=o!==void 0?o:1,this.radius=r,this.threshold=i,this.resolution=e!==void 0?new D(e.x,e.y):new D(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new V(a,n,{type:z}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new V(a,n,{type:z});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new V(a,n,{type:z});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),n=Math.round(n/2)}let s=Jt;this.highPassUniforms=I.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new L({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new D(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=J;this.copyUniforms=I.clone(p.uniforms),this.blendMaterial=new L({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Tt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new Ue,this.fsQuad=new k(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let r=Math.round(e/2),i=Math.round(o/2);this.renderTargetBright.setSize(r,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(r,i),this.renderTargetsVertical[a].setSize(r,i),this.separableBlurMaterials[a].uniforms.invSize.value=new D(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,o,r,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let s=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[c].uniforms.direction.value=l.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=l.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),s=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){let o=[];for(let r=0;r<e;r++)o.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new L({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new L({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ce.BlurDirectionX=new D(1,0);ce.BlurDirectionY=new D(0,1);var pe=new URLSearchParams(location.search),Co=pe.has("simples"),W=!!(window.__realismCfg||{}).v2||pe.has("v2"),gt=matchMedia("(max-width: 760px)").matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),mt=(pe.has("hq")||!gt)&&!pe.has("noao");function yo(){return new Promise(l=>{let e=()=>window.__ready&&window.__app?l():setTimeout(e,150);e()})}var io=`
varying vec3 vWPos; varying float vStage; varying float vKeep;
float rh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rh2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int k = 0; k < 4; k++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function bo(){let l=window.__realismCfg||{};if(l.remapFacade===!1)return"";let e=n=>`vec3(${n.map(s=>s.toFixed(4)).join(",")})`,o=l.facade||[.22,.205,.19],r=l.facadeMaxL??.2,i=l.roofA||[.1,.104,.112],a=l.roofB||[.19,.192,.205];return(W?`#define CONCRETE
`:"")+(l.whiteToFacade?`#define WHITE_TO_FACADE
`:"")+(l.grass?`#define GRASS_K ${e(l.grass)}
`:"")+`#define REMAP_FACADE
#define FACADE_C ${e(o)}
#define FACADE_L ${r.toFixed(4)}
#define ROOF_A ${e(i)}
#define ROOF_B ${e(a)}
`}function eo(l,e){let o=l.onBeforeCompile;l.onBeforeCompile=(i,a)=>{o&&o(i,a),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; attribute float aStage; varying float vStage; attribute float aKeep; varying float vKeep;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vStage = aStage; vKeep = aKeep;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",(e?`#define FORCE_CONCRETE
`:"")+bo()+`#include <common>
`+io+`
float gRough = -1.0; float gMetal = -1.0; float gBump = 0.0;`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec3 P = vWPos;
        vec3 wN = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
        vec3 c = diffuseColor.rgb;
        float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float up = abs(wN.y);
        bool brown = c.r > c.g * 1.25 && c.g > c.b * 1.15 && L > 0.05;
        bool green = c.g > c.r * 1.25 && c.g > c.b * 1.25;
        int st = int(vStage + 0.5);
        bool site = st == 5;
        #ifdef WHITE_TO_FACADE
        if (!site && st == 6 && L > 0.45 && up < 0.5 && vKeep < 0.5) { c = FACADE_C; diffuseColor.rgb = c; L = dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        #endif
        #ifdef FORCE_CONCRETE
        bool conc = true;
        #elif defined(CONCRETE)
        bool conc = st == 7;
        #else
        bool conc = false;
        #endif
        if (conc) {
          // concreto aparente: manchas, poros e marcas de f\xF4rma
          float n1 = fbm(P * 0.9), n2 = vn(P * 14.0), n3 = vn(P * 70.0);
          vec3 base = mix(c, vec3(0.36, 0.355, 0.34), 0.8);
          base *= (0.80 + 0.36 * n1) * (0.93 + 0.14 * n2);
          float pores = smoothstep(0.80, 0.92, vn(P * 150.0)) * 0.35;
          float lines;
          if (up > 0.7) { vec2 q = P.xz / vec2(1.22, 2.44); vec2 g2 = abs(fract(q) - 0.5); lines = smoothstep(0.492, 0.5, max(g2.x, g2.y)); }
          else { vec3 a = normalize(vec3(-wN.z, 0.0, wN.x) + 1e-5); float al = dot(P, a);
            lines = max(smoothstep(0.485, 0.5, abs(fract(P.y / 0.61) - 0.5)), smoothstep(0.492, 0.5, abs(fract(al / 1.22) - 0.5)) * 0.8); }
          base *= 1.0 - 0.42 * lines - pores;
          base *= 0.94 + 0.12 * rh2(floor(vec2(P.y / 0.61, dot(P.xz, vec2(0.7, 0.7)) / 1.22)));
          diffuseColor.rgb = base;
          gRough = 0.9; gMetal = 0.0; gBump = 0.0035 * n3 - 0.004 * lines - 0.003 * pores;
        } else if (!site && (st == 2 || st == 0 || st == 4 || st == 6) && up > 0.22 && up < 0.97 && L < 0.32 && !brown && !green) {
          // telha shingle: fiadas ao longo da queda do telhado
          vec3 dn = normalize(vec3(wN.x, 0.0, wN.z) + 1e-5);
          vec3 sideV = vec3(-dn.z, 0.0, dn.x);
          float u = dot(P, sideV), v = P.y / max(sqrt(1.0 - up * up), 0.2);
          float row = floor(v / 0.2);
          float uu = u / 0.33 + 0.5 * mod(row, 2.0);
          vec2 cell = vec2(floor(uu), row);
          float t = rh2(cell);
          float gx = abs(fract(uu) - 0.5), gy = fract(v / 0.2);
          float seam = smoothstep(0.47, 0.5, gx) + (1.0 - smoothstep(0.0, 0.07, gy));
          #ifdef REMAP_FACADE
          vec3 slate = mix(ROOF_A, ROOF_B, t);
          #else
          vec3 slate = c * mix(0.75, 1.3, t);
          #endif
          slate *= 0.85 + 0.3 * vn(P * 9.0);
          diffuseColor.rgb = mix(slate, slate * 0.35, clamp(seam, 0.0, 1.0));
          gRough = 0.78 - 0.18 * t; gMetal = 0.0; gBump = 0.03 * clamp(seam, 0.0, 1.0) + 0.01 * vn(P * 40.0);
        } else if (brown) {
          // madeira: r\xE9guas com veio
          vec3 a = up > 0.7 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(-wN.z, 0.0, wN.x) + 1e-5);
          float along = up > 0.7 ? P.x : dot(P, a);
          float across = up > 0.7 ? P.z : P.y;
          float board = floor(across / 0.12);
          float t = rh2(vec2(board, 3.0));
          float grain = vn(vec3(along * 1.6, across * 60.0, board)) * 0.6 + vn(vec3(along * 0.4, across * 140.0, board)) * 0.4;
          float seam = 1.0 - smoothstep(0.0, 0.06, fract(across / 0.12));
          diffuseColor.rgb = c * (0.75 + 0.5 * grain) * (0.85 + 0.3 * t);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.4, seam);
          gRough = 0.55; gMetal = 0.0; gBump = 0.004 * grain + 0.01 * seam;
        } else if (!site && st != 3 && (L < 0.04 || (st == 1 && L < 0.09)) && !green) {
          // esquadria / metal escuro anodizado
          diffuseColor.rgb = vec3(0.06, 0.058, 0.055);
          gRough = 0.38; gMetal = 0.65; gBump = 0.0;
        } else if (green) {
          // grama: manchas grandes, tufos e pontos secos
          float n = fbm(P * 0.35), m = fbm(P * 1.9), b = vn(P * 38.0), d = vn(P * 7.0);
          vec3 g = c * (0.72 + 0.5 * n) * (0.85 + 0.3 * m) * (0.82 + 0.36 * b);
          g = mix(g, g * vec3(1.25, 1.1, 0.7), smoothstep(0.62, 0.8, d) * 0.5);
          #ifdef GRASS_K
          g *= GRASS_K;
          #endif
          diffuseColor.rgb = g;
          gRough = 0.97; gMetal = 0.0; gBump = 0.012 * b + 0.02 * m;
        } else if (site && L < 0.45 && up > 0.9) {
          // asfalto e cal\xE7ada: agregado fino
          float a1 = vn(P * 90.0), a2 = fbm(P * 0.8), a3 = rh(floor(P * 140.0));
          diffuseColor.rgb = c * (0.82 + 0.25 * a2) * (0.9 + 0.2 * a1) * (0.92 + 0.16 * step(0.93, a3));
          gRough = 0.93; gMetal = 0.0; gBump = 0.0015 * a1;
        } else if (L > 0.45) {
          // pintura clara / bordas de laje
          diffuseColor.rgb = c * (0.96 + 0.06 * vn(P * 18.0));
          gRough = 0.55; gMetal = 0.0; gBump = 0.001 * vn(P * 60.0);
        } else {
          // reboco texturizado (grafiato fino) e concreto
          float n1 = fbm(P * 2.3), n2 = vn(P * 55.0), n3 = vn(P * 160.0);
          // paleta dos renders: o reboco escuro do IFC vira o cinza quente da fachada
          #ifdef REMAP_FACADE
          if (!site && L < FACADE_L && up < 0.5) c = FACADE_C;
          #endif
          diffuseColor.rgb = c * (0.86 + 0.22 * n1) * (0.93 + 0.14 * n2);
          gRough = 0.9; gMetal = 0.0; gBump = 0.004 * n2 + 0.0025 * n3;
        }
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (gRough >= 0.0) roughnessFactor = gRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if (gMetal >= 0.0) metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        // relevo: gradiente da altura em tela, como o bump map do three
        vec3 vSigmaX = dFdx(-vViewPosition), vSigmaY = dFdy(-vViewPosition);
        vec3 R1 = cross(vSigmaY, normal), R2 = cross(normal, vSigmaX);
        float fDet = dot(vSigmaX, R1);
        vec3 vGrad = sign(fDet) * (dFdx(gBump) * R1 + dFdy(gBump) * R2);
        if (abs(fDet) > 1e-9) normal = normalize(abs(fDet) * normal - vGrad);
      }`)};let r=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>r+"-real1"+(e?"c":""),l.needsUpdate=!0}function re(l){let e=l>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function xt(l,e,o,r){let i=l.attributes.position;for(let a=0;a<i.count;a++)r&&i.getY(a)<=r||i.setXYZ(a,i.getX(a)+(o()-.5)*e,i.getY(a)+(o()-.5)*e*.6,i.getZ(a)+(o()-.5)*e);return l}function ue(l){let e=l.index?l.toNonIndexed():l;for(let o of Object.keys(e.attributes))o!=="position"&&e.deleteAttribute(o);return e}function Ao(l){let e=re(7),o=[],r=l?5:8;for(let a=0;a<r;a++){let n=a/r,s=1.05*(1-n)**.9+.08,c=.26*(1-n*.5),u=new Ge(s,c,l?7:11,1,!0),p=u.attributes.position;for(let f=0;f<p.count;f++)if(p.getY(f)<0){let d=.75+.5*e();p.setXYZ(f,p.getX(f)*d,p.getY(f)-.04*e(),p.getZ(f)*d)}u.translate(0,.08+n*.86+c/2,0),u.rotateY(e()*6.28),o.push(ue(u))}let i=new Ge(.1,.14,6);return i.translate(0,1,0),o.push(ue(i)),We(o)}function _o(l){let e=re(3),o=[],r=l?5:9;for(let i=0;i<r;i++){let a=.42+e()*.3,n=xt(new ye(a,1),a*.35,e),s=e()*6.28,c=(e()-.35)*1.2,u=i===0?0:.45+e()*.25;n.translate(Math.cos(s)*u*Math.cos(c),Math.sin(c)*u*.7,Math.sin(s)*u*Math.cos(c)),o.push(ue(n))}return We(o)}function Eo(l){let e=re(11),o=[],r=l?2:3,i=l?7:11;for(let n=0;n<r;n++){let s=.95-n*.28,c=-.12+n*.13,u=i-n*2;for(let p=0;p<u;p++){let f=p/u*6.28+e()*.4+n,d=xt(new ye(.26-n*.03,1),.08,e);d.scale(1,.42,1),d.translate(Math.cos(f)*s,c+(e()-.5)*.05,Math.sin(f)*s),o.push(ue(d));let h=new wt(.025,.035,s,4,1,!0);h.rotateZ(Math.PI/2-.25),h.translate(s/2,c-.06,0),h.rotateY(-f),o.push(ue(h))}}let a=xt(new ye(.3,1),.08,e);return a.scale(1,.4,1),a.translate(0,.16,0),o.push(ue(a)),We(o)}var Ro=`
#include <color_fragment>
{
  vec3 P = vWPos;
  float n1 = fbm(P * 0.9), n2 = vn(P * 6.0), n3 = vn(P * 22.0);
  vec3 c0 = diffuseColor.rgb;
  vec3 c = c0 * (0.68 + 0.55 * n1) * (0.8 + 0.4 * n2);
  c = mix(c, c * vec3(1.18, 1.12, 0.72), smoothstep(0.55, 0.85, n2) * 0.35);
  c *= 0.78 + 0.32 * n3;
  diffuseColor.rgb = c;
}`;function to(l){let e=l.onBeforeCompile;l.onBeforeCompile=(r,i)=>{e&&e(r,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_INSTANCING
vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+io.replace("varying float vStage; varying float vKeep;","")).replace("#include <color_fragment>",Ro).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = 0.85;`)};let o=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>o+"-foliage1",l.needsUpdate=!0}function Po(l,e){let o={cone:Ao(e),ico:_o(e),cyl:Eo(e)},r=new Set;l.traverse(i=>{if(!i.isInstancedMesh)return;let a=i.geometry.type,n=i.geometry.parameters||{},s=null;a==="ConeGeometry"&&n.height===1?s=o.cone:a==="IcosahedronGeometry"&&n.radius===1?s=o.ico:a==="CylinderGeometry"&&n.radiusTop===1&&Math.abs(n.height-.35)<1e-6&&(s=o.cyl),s&&(i.geometry=s,r.has(i.material)||(to(i.material),r.add(i.material)))}),l.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.material||!i.material.color)return;let a=i.material.color.getHex();(a===2902576||a===3824698)&&!r.has(i.material)&&(to(i.material),r.add(i.material))})}function oo(l){let o=document.createElement("canvas");o.width=o.height=256;let r=o.getContext("2d"),i=re(l==="leaf"?21:37);if(l==="leaf"){let n=[];for(let s=0;s<520;s++){let c=i()*6.283,u=Math.sqrt(i())*108;n.push({x:128+Math.cos(c)*u,y:128+Math.sin(c)*u*.92,v:95+i()*160,s:4.5+i()*5.5,rot:i()*3.14})}n.sort((s,c)=>s.v-c.v);for(let s of n)r.save(),r.translate(s.x,s.y),r.rotate(s.rot),r.fillStyle=`rgb(${s.v*.86|0},${s.v|0},${s.v*.7|0})`,r.beginPath(),r.ellipse(0,0,s.s,s.s*.5,0,0,6.283),r.fill(),r.restore()}else{r.lineCap="round";let n=(s,c,u,p,f,d)=>{let h=Math.hypot(u-s,p-c)/2.6,m=u-s,M=p-c,S=Math.hypot(m,M),y=m/S,C=M/S;for(let v=0;v<h;v++){let b=v/h,R=s+m*b,P=c+M*b,g=f*(1-.65*b)*(.75+.5*i());for(let x of[-1,1]){let T=x*(.9+.35*i()),_=y*Math.cos(T)-C*Math.sin(T),E=y*Math.sin(T)+C*Math.cos(T),A=105+i()*150;r.strokeStyle=`rgb(${A*.8|0},${A|0},${A*.74|0})`,r.lineWidth=d,r.beginPath(),r.moveTo(R,P),r.lineTo(R+_*g,P+E*g),r.stroke()}}r.strokeStyle="rgb(96,80,60)",r.lineWidth=d+1,r.beginPath(),r.moveTo(s,c),r.lineTo(u,p),r.stroke()};n(128,252,128,8,34,2.2);for(let s=0;s<7;s++){let c=225-s*30,u=100-s*11;n(128,c,128-u,c-46,20,1.8),n(128,c,128+u,c-46,20,1.8)}}r.fillStyle="rgb(88,104,72)";for(let[n,s]of[[0,0],[246,0],[0,246],[246,246]])r.fillRect(n,s,10,10);let a=new bt(o);return a.colorSpace=qt,a.anisotropy=4,a}function vt(l){let e=[],o=[],r=[];l((s,c,u,p)=>{let f=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,-1,0,0],[1,1,1,1],[-1,1,0,1]];for(let[d,h,m,M]of f){let S=[s[0]+c[0]*d+u[0]*h,s[1]+c[1]*d+u[1]*h,s[2]+c[2]*d+u[2]*h];e.push(...S);let y=p(S),C=Math.hypot(...y)||1;o.push(y[0]/C,y[1]/C,y[2]/C),r.push(m,M)}},(s,c)=>{let p=(s.index?s.toNonIndexed():s).attributes.position;for(let f=0;f<p.count;f++){let d=[p.getX(f),p.getY(f),p.getZ(f)];e.push(...d);let h=c(d),m=Math.hypot(...h)||1;o.push(h[0]/m,h[1]/m,h[2]/m),r.push(.015,.015)}});let n=new ie;return n.setAttribute("position",new $(e,3)),n.setAttribute("normal",new $(o,3)),n.setAttribute("uv",new $(r,2)),n.computeBoundingBox(),n.computeBoundingSphere(),n}var ro=(l,e)=>[l[1]*e[2]-l[2]*e[1],l[2]*e[0]-l[0]*e[2],l[0]*e[1]-l[1]*e[0]],qe=l=>{let e=Math.hypot(...l)||1;return[l[0]/e,l[1]/e,l[2]/e]};function wo(l){let e=re(5),o=l?22:44;return vt((r,i)=>{i(new ye(.5,1),a=>a);for(let a=0;a<o;a++){let n=qe([e()-.5,e()-.35,e()-.5]),s=.3+.55*e(),c=[n[0]*s,n[1]*s*.8,n[2]*s],u=qe(ro(n,qe([e()-.5,e()-.5,e()-.5]))),p=qe(ro(n,u)),f=.36+.2*e(),d=.5,h=[u[0]*f,u[1]*f,u[2]*f],m=[(p[0]+n[0]*d)*f,(p[1]+n[1]*d)*f,(p[2]+n[2]*d)*f];r(c,h,m,M=>[M[0],M[1]+.25,M[2]])}})}function Do(l){let e=re(9),o=l?7:12,r=l?6:9;return vt((i,a)=>{let n=new Ge(.22,1,6,1,!0);n.translate(0,.52,0),a(n,c=>[c[0],.25,c[2]]);for(let c=0;c<o;c++){let u=c/o,p=.1+.86*u,f=1*(1-u)**.85+.1;for(let d=0;d<r;d++){let h=d/r*6.283+c*.9+e()*.5,m=[Math.cos(h),-.05-.06*e(),Math.sin(h)],M=f*.62,S=[m[0]*f*.5,m[1]*f*.5,m[2]*f*.5],y=[-Math.sin(h)*M,0,Math.cos(h)*M];i([S[0],p+S[1],S[2]],y,S,C=>[m[0]*.6,1,m[2]*.6])}}let s=.16;i([0,1,0],[s,0,0],[0,s,0],()=>[0,1,0]),i([0,1,0],[0,0,s],[0,s,0],()=>[0,1,0])})}function Bo(l){let e=re(13);return vt(o=>{for(let[r,i,a,n]of[[l?8:13,1.08,-.1,.1],[l?6:9,.72,.06,.22],[l?4:6,.42,.16,.4]])for(let s=0;s<r;s++){let c=s/r*6.283+e()*.35+i,u=[Math.cos(c),n*.35,Math.sin(c)],p=i*.52,f=[u[0]*i*.5,u[1]*i*.5,u[2]*i*.5],d=[-Math.sin(c)*p,0,Math.cos(c)*p];o([f[0],a+f[1],f[2]],d,f,()=>[u[0]*.3,1,u[2]*.3])}})}function Fo(l,e){let o=oo("leaf"),r=oo("needle"),i=(n,s)=>{let c=new Nt({map:n,alphaTest:.38,side:lt,roughness:.92,metalness:0,color:new N(s,s,s*.9)});return c.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`float fdKeep = 1.0;
#include <normal_fragment_begin>`).replace(/float faceDirection = gl_FrontFacing \? 1\.0 : - 1\.0;/,"float faceDirection = 1.0;")},c.customProgramCacheKey=()=>"cards1",[c,new Lt({depthPacking:Vt,map:n,alphaTest:.38,side:lt})]},a={cone:[Do(e),...i(r,2.3)],ico:[wo(e),...i(o,1.7)],cyl:[Bo(e),...i(r,2.3)]};l.traverse(n=>{if(!n.isInstancedMesh)return;let s=n.geometry.type,c=n.geometry.parameters||{},u=null;s==="ConeGeometry"&&c.height===1?u=a.cone:s==="IcosahedronGeometry"&&c.radius===1?u=a.ico:s==="CylinderGeometry"&&c.radiusTop===1&&Math.abs(c.height-.35)<1e-6&&(u=a.cyl),u&&(n.geometry=u[0],n.material=u[1],n.customDepthMaterial=u[2],n.castShadow=!0,n.receiveShadow=!0)})}function Go(l){let e=l.onBeforeCompile;l.onBeforeCompile=(r,i)=>{e&&e(r,i),r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    { vec3 vd = normalize(vViewPosition); vec3 gn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      float fr = pow(1.0 - abs(dot(vd, gn)), 3.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.035, 0.05, 0.06), 0.55);
      diffuseColor.a = max(diffuseColor.a, 0.5 + 0.45 * fr); }`)};let o=l.customProgramCacheKey?l.customProgramCacheKey():"";l.customProgramCacheKey=()=>o+"-glass2",l.needsUpdate=!0}(async function(){if(await yo(),Co)return;let e=window.__app,o=e.renderer,r=e.scene,i=e.camera,a=()=>window.__invalidate&&window.__invalidate();o.toneMapping=Ne;let n=new L({side:yt,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new B(0,1,0)},zen:{value:new N(6262730)},hor:{value:new N(13885676)},glow:{value:new N(16773590)},k:{value:1},night:{value:0},clouds:{value:W?1:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * viewMatrix * vec4((modelMatrix * vec4(position, 1.0)).xyz, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 sunDir, zen, hor, glow; uniform float k, night, clouds; varying vec3 vDir;
      float hs(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float stars(vec3 d, float sc, float th){ vec3 q = d * sc; vec3 g = floor(q); float r = hs(g + 13.7);
        vec3 c = vec3(hs(g + 1.3), hs(g + 7.1), hs(g + 3.9)) * 0.6 + 0.2;
        float dist = length(fract(q) - c);
        return step(th, r) * smoothstep(0.22, 0.0, dist) * (0.35 + 1.6 * fract(r * 97.31)); }
      void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.0);
        if (night > 0.5) {
          // c\xE9u noturno: degrad\xEA azul-escuro, Via L\xE1ctea discreta e estrelas
          vec3 c = mix(vec3(0.0042, 0.0075, 0.0170), vec3(0.0006, 0.0010, 0.0032), pow(h, 0.55));
          vec3 axis = normalize(vec3(0.45, 0.35, 0.82));
          float band = exp(-pow(dot(d, axis) / 0.16, 2.0)) * (0.35 + 0.65 * vn3(d * 9.0)) * (0.5 + 0.5 * vn3(d * 30.0));
          c += vec3(0.020, 0.022, 0.032) * band;
          float st = stars(d, 220.0, 0.972) + 0.7 * stars(d, 480.0, 0.975) + band * 0.9 * stars(d, 900.0, 0.94);
          vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.92, 0.8), hs(floor(d * 260.0) + 5.0));
          c += tint * st * 0.9 * smoothstep(0.0, 0.12, d.y);
          c = mix(c, vec3(0.0034, 0.0068, 0.0170), smoothstep(0.10, -0.02, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
          return;
        }
        vec3 c = mix(hor, zen, pow(h, 0.45));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        c += glow * (pow(s, 12.0) * 0.35 + pow(s, 400.0) * 1.5);
        if (clouds > 0.5 && d.y > 0.0) {
          // nuvens altas e esparsas
          vec2 q = d.xz / (d.y + 0.18) * 1.1;
          float n = 0.5 * vn3(vec3(q, 3.7)) + 0.25 * vn3(vec3(q * 2.1, 9.1)) + 0.125 * vn3(vec3(q * 4.3, 1.3)) + 0.0625 * vn3(vec3(q * 8.7, 5.5));
          float cl = smoothstep(0.50, 0.74, n / 0.9375) * smoothstep(0.03, 0.3, d.y);
          vec3 cc = mix(vec3(0.80, 0.84, 0.90), vec3(1.0, 0.99, 0.97), smoothstep(0.55, 0.8, n / 0.9375)) + glow * 0.3 * pow(s, 5.0);
          c = mix(c, cc, cl * 0.8);
        }
        c = mix(c, hor * 0.85, smoothstep(0.0, -0.25, d.y));
        gl_FragColor = vec4(c * k, 1.0);
        #include <colorspace_fragment>
      }`}),s=new ne(new ft(1,32,16),n);s.scale.setScalar(1500),s.frustumCulled=!1,s.raycast=()=>{},s.renderOrder=-10,s.onBeforeRender=(g,x,T)=>s.position.copy(T.position),r.add(s);let c={sunPosition:n.uniforms.sunDir},u=new Ot(o),p=new Xt,f=new ne(new ft(50,32,16),n.clone());f.material.uniforms.k.value=1,p.add(f);let d=new ne(new _t(49,32),new Ue({color:3820076}));d.rotation.x=-Math.PI/2,d.position.y=-2,p.add(d);let h=null,m=new B(9,9,9),M={lajes:7,pilares:7,vigas:7,blocos:7,estacas:7,baldrame:7,esquadrias:1,cobertura:2,fachada:3,fachadaLaje:3,reboco:6,alvenaria:4,acabamentos:4,terreno:5,entorno:5,implantacao:5,rua:5,vizinhos:5};for(let g of e.groups){let x=g.geometry,T=x.attributes.position.count,_=g.userData.bldg==="SITE"?5:M[g.userData.stage]||0;x.setAttribute("aStage",new Ce(new Float32Array(T).fill(_),1));let E=new Float32Array(T);if(_===6){let A=x.attributes.position,F=x.index,H=new Uint8Array(T);for(let G=0;G<F.count;G+=3){let q=F.getX(G),j=F.getX(G+1),X=F.getX(G+2),w=[A.getY(q),A.getY(j),A.getY(X)];Math.max(...w)-Math.min(...w)>.9&&(H[q]=H[j]=H[X]=1)}for(let G=0;G<T;G++)E[G]=H[G]?0:1}x.setAttribute("aKeep",new Ce(E,1))}eo(e.mats.opaque),W&&e.mats.concretoBorda&&(eo(e.mats.concretoBorda,!0),e.mats.concretoBorda.emissive.setHex(0));for(let g of e.groups){let x=g.material;g.userData.glass&&x&&(x.roughness=.02,x.metalness=.1,x.envMapIntensity=W?2.4:1.6,x.needsUpdate=!0,W&&!x.__g2&&(x.__g2=1,Go(x)))}e.ground.material.roughness=1,pe.has("semveg")||(W?Fo(r,gt):Po(r,gt)),W&&mt&&(o.shadowMap.type=zt,e.sun.shadow.radius=2.5,r.traverse(g=>{g.material&&(Array.isArray(g.material)?g.material:[g.material]).forEach(x=>{x.needsUpdate=!0})}));let S=null,y=null,C=null,v=new D;if(mt){o.getSize(v);let g=o.getPixelRatio(),x=new V(v.x*g,v.y*g,{type:z,samples:4});S=new ze(o,x),S.addPass(new Oe(r,i)),y=new Pe(r,i,v.x,v.y),y.normalMaterial.flatShading=!0,y.normalMaterial.needsUpdate=!0,y.updateGtaoMaterial({radius:.4,distanceExponent:1,thickness:1,scale:1,samples:12}),y.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),y.blendIntensity=.75,pe.has("nogtao")||S.addPass(y),W&&(C=new ce(new D(v.x,v.y),.3,.6,.6),C.enabled=!1,S.addPass(C)),S.addPass(new ke),W&&S.addPass(new le({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - 0.5; float v = smoothstep(0.85, 0.25, length(p * vec2(1.0, 0.85)));
          vec3 g = c.rgb; float l = dot(g, vec3(0.299, 0.587, 0.114)); g = mix(vec3(l), g, 1.06); g = (g - 0.5) * 1.05 + 0.5; g *= mix(0.82, 1.0, v);
          gl_FragColor = vec4(g, c.a); }`}))}let b=new B,R=0,P=0;window.__realRender=()=>{let g=document.body.classList.contains("night");if(b.copy(e.sun.position).sub(e.sun.target.position).normalize(),s.visible=!0,n.uniforms.night.value=g?1:0,g&&(r.background=null),g)r.environment=h?h.texture:null,r.environmentIntensity=.06;else{r.background=null,c.sunPosition.value.copy(b),r.fog&&r.fog.color.copy(n.uniforms.hor.value),b.distanceTo(m)>.02&&(m.copy(b),f.material.uniforms.sunDir.value.copy(b),h&&h.dispose(),h=u.fromScene(p,.04),r.environment=h.texture);let x=Gt.clamp(b.y*3,0,1);r.environmentIntensity=.45+.35*x,o.toneMappingExposure=.95+.15*x}S?(o.getSize(v),(v.x!==R||v.y!==P)&&(R=v.x,P=v.y,S.setPixelRatio(o.getPixelRatio()),S.setSize(v.x,v.y)),y.enabled=!0,C&&(C.enabled=g),S.render()):o.render(r,i)},window.__realism={sky:s,gtao:y,composer:S,HQ:mt},a(),setTimeout(a,300)})();})();
