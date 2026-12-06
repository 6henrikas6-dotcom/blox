import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
export const commands = [
 new SlashCommandBuilder().setName('ping').setDescription('Check bot status'),
 new SlashCommandBuilder().setName('setup').setDescription('Configure server channels').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addChannelOption(o=>o.setName('log_channel').setDescription('Audit log channel'))
  .addChannelOption(o=>o.setName('announcement_channel').setDescription('Update announcements channel')),
 new SlashCommandBuilder().setName('security').setDescription('Server protection').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addSubcommand(s=>s.setName('status').setDescription('Show protection status'))
  .addSubcommand(s=>s.setName('lockdown').setDescription('Restrict @everyone from sending messages'))
  .addSubcommand(s=>s.setName('unlock').setDescription('Restore saved permission overwrites')),
 new SlashCommandBuilder().setName('mod').setDescription('Moderation tools').setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
  .addSubcommand(s=>s.setName('warn').setDescription('Record a warning').addUserOption(o=>o.setName('user').setDescription('Member').setRequired(true)).addStringOption(o=>o.setName('reason').setDescription('Reason').setRequired(true)))
  .addSubcommand(s=>s.setName('timeout').setDescription('Timeout a member').addUserOption(o=>o.setName('user').setDescription('Member').setRequired(true)).addIntegerOption(o=>o.setName('minutes').setDescription('1 to 40320').setMinValue(1).setMaxValue(40320).setRequired(true)).addStringOption(o=>o.setName('reason').setDescription('Reason'))),
 new SlashCommandBuilder().setName('announce').setDescription('Publish a product update').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('title').setDescription('Title').setMaxLength(256).setRequired(true))
  .addStringOption(o=>o.setName('body').setDescription('Announcement text').setMaxLength(4000).setRequired(true))
  .addBooleanOption(o=>o.setName('everyone').setDescription('Mention @everyone (requires Mention Everyone permission)'))
  .addRoleOption(o=>o.setName('role').setDescription('Role to mention in announcement')),

 new SlashCommandBuilder().setName('updates').setDescription('Manage update DM subscriptions')
  .addSubcommand(s=>s.setName('subscribe').setDescription('Opt in to future update DMs'))
  .addSubcommand(s=>s.setName('unsubscribe').setDescription('Opt out of update DMs')),
 new SlashCommandBuilder().setName('ticket-config').setDescription('Configure the ticket transcript and feedback channel').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addChannelOption(o=>o.setName('feedback_channel').setDescription('Channel for transcripts and feedback').addChannelTypes(0).setRequired(true)),
 new SlashCommandBuilder().setName('suggestion').setDescription('Submit a suggestion with an optional image')
  .addStringOption(o=>o.setName('idea').setDescription('Your suggestion').setMinLength(5).setMaxLength(1800).setRequired(true))
  .addAttachmentOption(o=>o.setName('image').setDescription('Optional image or example'))
  .addStringOption(o=>o.setName('reason').setDescription('Why would this be useful?').setMaxLength(800)),
 new SlashCommandBuilder().setName('suggestion-config').setDescription('Configure the suggestions channel').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addChannelOption(o=>o.setName('channel').setDescription('Where suggestions should be posted').addChannelTypes(0).setRequired(true)),
 new SlashCommandBuilder().setName('apply').setDescription('Submit a staff application form'),
 new SlashCommandBuilder().setName('applications').setDescription('View recent staff applications').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addIntegerOption(o=>o.setName('limit').setDescription('Number of applications to show (1–15)').setMinValue(1).setMaxValue(15)),
 new SlashCommandBuilder().setName('suggestion-status').setDescription('Change the status of a suggestion').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('message_id').setDescription('Discord message ID of the suggestion').setRequired(true))
  .addStringOption(o=>o.setName('status').setDescription('New status').setRequired(true)
   .addChoices({name:'Pending',value:'pending'},{name:'Accepted',value:'accepted'},{name:'In Progress',value:'in_progress'},{name:'Implemented',value:'implemented'},{name:'Denied',value:'denied'}))
  .addStringOption(o=>o.setName('note').setDescription('Staff comment (optional)').setMaxLength(500)),
 new SlashCommandBuilder().setName('giveaway-reroll').setDescription('Select new winners for a finished giveaway').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('message_id').setDescription('Discord message ID of the finished giveaway').setRequired(true))
  .addIntegerOption(o=>o.setName('winners').setDescription('Number of new winners (1–20)').setMinValue(1).setMaxValue(20)),
 new SlashCommandBuilder().setName('faq-set').setDescription('Create or update an automatic reply').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('trigger').setDescription('Exact question or phrase').setMinLength(3).setMaxLength(100).setRequired(true))
  .addStringOption(o=>o.setName('answer').setDescription('Automatic reply').setMinLength(1).setMaxLength(1500).setRequired(true)),
 new SlashCommandBuilder().setName('faq-remove').setDescription('Disable an automatic reply').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('trigger').setDescription('Question or phrase').setRequired(true)),
 new SlashCommandBuilder().setName('faq-list').setDescription('View auto-responder rules').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
 new SlashCommandBuilder().setName('dm').setDescription('Send a private message to a member through the bot').setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addUserOption(o=>o.setName('user').setDescription('Recipient').setRequired(true))
  .addStringOption(o=>o.setName('message').setDescription('Message text').setMinLength(1).setMaxLength(1800).setRequired(true)),
 new SlashCommandBuilder().setName('dm-history').setDescription('View bot DM delivery history').setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addIntegerOption(o=>o.setName('limit').setDescription('Number of records (1–15)').setMinValue(1).setMaxValue(15)),
 new SlashCommandBuilder().setName('dm-update').setDescription('Send an update DM to subscribed members').setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addStringOption(o=>o.setName('title').setDescription('Update title').setMinLength(3).setMaxLength(100).setRequired(true))
  .addStringOption(o=>o.setName('message').setDescription('Update text').setMinLength(5).setMaxLength(1500).setRequired(true)),
 new SlashCommandBuilder().setName('createorder').setDescription('Create a digital order (administrators only)').setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .addStringOption(o=>o.setName('ordernumber').setDescription('Order number').setMinLength(3).setMaxLength(40).setRequired(true))
  .addStringOption(o=>o.setName('product_name').setDescription('Product name').setMinLength(1).setMaxLength(150).setRequired(true))
  .addUserOption(o=>o.setName('buyer').setDescription('Buyer (recommended)'))
  .addStringOption(o=>o.setName('productnumber').setDescription('Item number (default: 1)').setMaxLength(30)),
 new SlashCommandBuilder().setName('product').setDescription('Product-specific customer updates (administrators only)').setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addSubcommand(c=>c.setName('announcement').setDescription('DM customers who bought a specific Product Library product')
   .addStringOption(o=>o.setName('product').setDescription('Select product from Product Library').setRequired(true).setAutocomplete(true))
   .addStringOption(o=>o.setName('title').setDescription('Update heading').setMinLength(3).setMaxLength(100).setRequired(true))
   .addStringOption(o=>o.setName('message').setDescription('Important product update, not advertising').setMinLength(5).setMaxLength(1200).setRequired(true))),
 new SlashCommandBuilder().setName('giveproduct').setDescription('Send a Product Library file to a server member (admin only)').setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addUserOption(o=>o.setName('user').setDescription('Member who will receive the product via DM').setRequired(true))
  .addStringOption(o=>o.setName('product').setDescription('Select a product from your library').setRequired(true).setAutocomplete(true)),
 new SlashCommandBuilder().setName('recieveorder').setDescription('Receive your purchased product in DMs')
  .addStringOption(o=>o.setName('ordernumber').setDescription('Your order number').setRequired(true))
  .addStringOption(o=>o.setName('productname').setDescription('Exact product name').setRequired(true)),
 new SlashCommandBuilder().setName('rank').setDescription('Show your activity XP')
].map(command=>command.toJSON());
