						import { __ } from '@wordpress/i18n';
						import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
						import { PanelBody,  TextControl, ToggleControl, PanelRow } from '@wordpress/components';

						import '../../../../../bpl-tools/Components/style.scss';
						import Label from '../../../../../bpl-tools/Components/Label/Label';
						import BBlocksAds from '../../../../../bpl-tools/Components/Utility/BBlocksAds';
						import HelpPanel from '../../../../../bpl-tools/Components/HelpPanel/HelpPanel';
						import { InlineMediaUpload } from '../../../../../bpl-tools/Components/MediaControl/MediaControl';
						import Device from '../../../../../bpl-tools/Components/Device/Device';
					
						import { verticalTopIcon, verticalCenterIcon, verticalBottomIcon } from '../../../utils/icons';
						import { AdvertiseCard } from "../../../../../bpl-tools/ProControls/AdvertiseCard";
						

						const Settings = ({ attributes, setAttributes,deviceT }) => {


				



							const {
								sourceType,
								ytNoCookie,
								videoSources,
								posterSources,
								youtubeUrl,
								youtubeUrlTablet,
								youtubeUrlMobile,
								vimeoUrl,
								vimeoUrlTablet,
								vimeoUrlMobile,
								video,
								poster,
								verticalAlign,
								textAlign,
							} = attributes;

							const getMedia = media => ({
								id: media?.id ?? null,
								url: media?.url ?? '',
								alt: media?.alt ?? '',
								title: media?.title ?? ''
							});

							const getVideoUrl = (device, format) => {
								const fromSources = videoSources?.[device]?.[format]?.url;
								if (fromSources) return fromSources;
								if (device === 'desktop' && format === 'mp4') return video?.url || '';
								return '';
							};

							const getPosterUrl = device => {
								const fromSources = posterSources?.[device]?.url;
								if (fromSources) return fromSources;
								if (device === 'desktop') return poster?.url || '';
								return '';
							};

							const updateVideoSource = (device, format, url) => {
								const next = {
									...videoSources,
									[device]: {
										...videoSources?.[device],
										[format]: getMedia({ url })
									}
								};
								if (device === 'desktop' && format === 'mp4') {
									setAttributes({ video: getMedia({ url }), videoSources: next });
								} else {
									setAttributes({ videoSources: next });
								}
							};

							const updatePosterSource = (device, url) => {
								const next = {
									...posterSources,
									[device]: getMedia({ url })
								};
								if (device === 'desktop') {
									setAttributes({ poster: getMedia({ url }), posterSources: next });
								} else {
									setAttributes({ posterSources: next });
								}
							};

							






							return <>
								<InspectorControls>
									<div className='bPlInspectorInfo'>
										<BBlocksAds />
									</div>

									<HelpPanel slug='video-background-block' docsLink='https://bblockswp.com/docs/video-background-block' />


									<PanelBody className='bPlPanelBody' title={__('Video Sources', 'video-background-block')}>
									<AdvertiseCard planLink="admin.php?page=video-background-block-dashboard#/pricing" />
									
										
										<PanelRow><Label>Responsive Video URLs</Label><Device/></PanelRow>

										{sourceType === 'self' && <>
										{deviceT === "desktop" && <>
										{/* <Label className='mt20'>{__('Desktop Video', 'video-background-block')}</Label> */}
															<div className="vbb-field">
											<label className="vbb-label">
												{__('MP4 URL', 'video-background-block')}
												<span className="vbb-required">*</span>
											</label>

											<InlineMediaUpload
												value={getVideoUrl('desktop', 'mp4')}
												types={['video']}
												onChange={val => updateVideoSource('desktop', 'mp4', val)}
												placeholder={__('MP4 URL', 'video-background-block')}
											/>
										</div>
											<small style={{color:"orange"}}><strong>Desktop MP4 is required; Tablet, Mobile, and other video URLs are optional.</strong></small>
											<Label>{__('WebM URL (optional)', 'video-background-block')}</Label>
											<InlineMediaUpload value={getVideoUrl('desktop', 'webm')} types={['video']} onChange={val => updateVideoSource('desktop', 'webm', val)} placeholder={__('WebM URL', 'video-background-block')} />
											<Label>{__('OGG URL (optional)', 'video-background-block')}</Label>
											<InlineMediaUpload value={getVideoUrl('desktop', 'ogg')} types={['video']} onChange={val => updateVideoSource('desktop', 'ogg', val)} placeholder={__('OGG URL', 'video-background-block')} />
	</>}
										{deviceT !== "desktop" && <p className='vbbDeviceSourceNote' style={{ marginTop: 0 }}>
											{'tablet' === deviceT
												? __('A separate tablet video is a Pro feature. Without one, tablets play the desktop video.', 'video-background-block')
												: __('A separate mobile video is a Pro feature. Without one, phones play the tablet video, or the desktop video if there is no tablet video.', 'video-background-block')}
										</p>}
											
									

										</>}

										{sourceType === 'youtube' && <>
										{deviceT === "desktop" &&	<TextControl placeholder='url...' label={__('YouTube URL (Desktop)', 'video-background-block')} value={youtubeUrl} onChange={val => setAttributes({ youtubeUrl: val })} /> }
										{deviceT === "tablet" &&<TextControl placeholder='url...' label={__('YouTube URL (Tablet)', 'video-background-block')} value={youtubeUrlTablet} onChange={val => setAttributes({ youtubeUrlTablet: val })} /> }
										{deviceT === "mobile" &&<TextControl placeholder='url...' label={__('YouTube URL (Mobile)', 'video-background-block')} value={youtubeUrlMobile} onChange={val => setAttributes({ youtubeUrlMobile: val })} /> }

										
											
											<ToggleControl label={__('Use no-cookie domain', 'video-background-block')} checked={!!ytNoCookie} onChange={val => setAttributes({ ytNoCookie: val })} />
										</>}

										{sourceType === 'vimeo' && <>
											{deviceT === "desktop" &&<TextControl placeholder='url...' label={__('Vimeo URL (Desktop)', 'video-background-block')} value={vimeoUrl} onChange={val => setAttributes({ vimeoUrl: val })} />}
											{deviceT === "tablet" &&	<TextControl placeholder='url...' label={__('Vimeo URL (Tablet)', 'video-background-block')} value={vimeoUrlTablet} onChange={val => setAttributes({ vimeoUrlTablet: val })} />}
											{deviceT === "mobile" &&<TextControl placeholder='url...' label={__('Vimeo URL (Mobile)', 'video-background-block')} value={vimeoUrlMobile} onChange={val => setAttributes({ vimeoUrlMobile: val })} />}

										
											
										</>}
									</PanelBody> 


									<PanelBody className='bPlPanelBody' title={__('Poster', 'video-background-block')} initialOpen={false}>
										
										<InlineMediaUpload  className='mb5' label={__('Desktop Poster', 'video-background-block')} value={getPosterUrl('desktop')} types={['image']} onChange={val => updatePosterSource('desktop', val)} placeholder={__('Enter image URL', 'video-background-block')} />
									<AdvertiseCard planLink="admin.php?page=video-background-block-dashboard#/pricing" />

										
									</PanelBody>
									<PanelBody  className='bPlPanelBody' title={__('Audio', 'video-background-block')} initialOpen={false}>
									<AdvertiseCard planLink="admin.php?page=video-background-block-dashboard#/pricing" />

									</PanelBody>
									<PanelBody  className='bPlPanelBody' title={__('Display Conditions', 'video-background-block')} initialOpen={false}>
									<AdvertiseCard planLink="admin.php?page=video-background-block-dashboard#/pricing" />

									</PanelBody>


									<AdvertiseCard planLink="admin.php?page=video-background-block-dashboard#/pricing" />
									

								</InspectorControls>


								<BlockControls>
									<AlignmentToolbar value={verticalAlign} onChange={val => setAttributes({ verticalAlign: val })} label={__('Vertical alignment', 'video-background-block')} describedBy={__('Change vertical alignment', 'video-background-block')} alignmentControls={[
										{ title: __('Content in top', 'video-background-block'), align: 'flex-start', icon: verticalTopIcon },
										{ title: __('Content in center', 'video-background-block'), align: 'center', icon: verticalCenterIcon },
										{ title: __('Content in bottom', 'video-background-block'), align: 'flex-end', icon: verticalBottomIcon }
									]} />

									<AlignmentToolbar value={textAlign} onChange={val => setAttributes({ textAlign: val })} />
								</BlockControls>

					
								
							</>;
						};
						export default Settings;
